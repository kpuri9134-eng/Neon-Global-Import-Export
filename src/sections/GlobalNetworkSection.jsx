import React from 'react';
import { Building2, Factory, Handshake } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

const CARDS = [
  {
    title: 'International Buyer Network',
    icon: Building2,
    desc: 'Connect with structured sourcing workflows tailored to commercial importers, distributors, and retail buyers.',
    cta: 'Become a Buyer',
    type: 'Buyer Enquiry',
  },
  {
    title: 'Global Supplier Network',
    icon: Factory,
    desc: 'Manufacturers and exporters can register interest to participate in upcoming international sourcing enquiries.',
    cta: 'Become a Supplier',
    type: 'Supplier Enquiry',
  },
  {
    title: 'Business Partnership Opportunities',
    icon: Handshake,
    desc: 'Explore logistics, trade coordination, and regional collaboration opportunities with NEON.',
    cta: 'Explore Partnerships',
    type: 'Business Partnership',
  },
];

export function GlobalNetworkSection({ onSelectEnquiryType }) {
  const handleSelect = (type) => {
    if (onSelectEnquiryType) onSelectEnquiryType(type);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="global-network" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 13 • Trade Ecosystem"
          title="Global Buyers & Suppliers"
          description="Connecting international buyers, exporters, and trade partners through a structured enquiry process."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {CARDS.map(({ title, icon: Icon, desc, cta, type }) => (
            <div key={title} className="flex flex-col rounded-2xl border border-neon-border bg-neon-offwhite p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-neon-orange text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neon-navy">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neon-muted">{desc}</p>
              <Button variant="secondary" className="mt-6 w-full" onClick={() => handleSelect(type)}>
                {cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
