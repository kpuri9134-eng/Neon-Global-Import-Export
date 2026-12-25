import React from 'react';
import { Scale, ShieldCheck, Hash, Calculator, FileSpreadsheet } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const ITEMS = [
  { title: 'Customs Clearance Coordination', icon: ShieldCheck, desc: 'Aligning documentation packets with licensed customs brokers for smooth entry and exit.' },
  { title: 'Import / Export Regulations', icon: Scale, desc: 'Awareness of general destination-country requirements and restricted product checklists.' },
  { title: 'HS Code Classification Support', icon: Hash, desc: 'Preliminary guidance on Harmonized System tariff codes (final rulings rest with customs authorities).' },
  { title: 'Duties and Tax Information', icon: Calculator, desc: 'General overview of applicable import duties, levies, and documentation needed for assessment.' },
  { title: 'Trade Compliance Documentation', icon: FileSpreadsheet, desc: 'Organized record-keeping checklists to support transparent cross-border trade filings.' },
];

export function ComplianceSection() {
  return (
    <section id="compliance" className="bg-neon-orangeLight/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 08 • Regulatory Support"
          title="Customs & Trade Compliance"
          description="Structured coordination to help navigate customs requirements. All final regulatory determinations remain with official customs authorities."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ title, icon: Icon, desc }) => (
            <div key={title} className="rounded-2xl border border-neon-border bg-white p-6">
              <Icon className="mb-3 h-6 w-6 text-neon-orange" />
              <h3 className="text-base font-bold text-neon-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neon-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
