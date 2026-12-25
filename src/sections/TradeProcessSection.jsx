import React from 'react';
import { SectionHeading } from '../components/SectionHeading';

const STEPS = [
  { num: '01', title: 'Submit Business Enquiry', desc: 'Share your import, export, or sourcing objectives through our enquiry form.' },
  { num: '02', title: 'Share Product Requirements', desc: 'Provide specifications, target volumes, packaging expectations, and destination details.' },
  { num: '03', title: 'Supplier / Buyer Coordination', desc: 'We coordinate suitable commercial discussions and align key trade parameters.' },
  { num: '04', title: 'Quotation & Confirmation', desc: 'Review itemized pricing, Incoterms, estimated timelines, and order confirmation.' },
  { num: '05', title: 'Documentation & Shipment', desc: 'Prepare commercial documents, coordinate customs clearance, and dispatch cargo.' },
  { num: '06', title: 'Delivery & Business Follow-up', desc: 'Monitor arrival, handover coordination, and post-delivery commercial follow-up.' },
];

export function TradeProcessSection() {
  return (
    <section id="process" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 11 • Workflow"
          title="How Global Trade Works with NEON"
          description="A clear six-step operating model designed to keep every trade transaction organized."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="group relative rounded-2xl border border-neon-border bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-neon-orange/60 hover:bg-orange-50/40 hover:shadow-xl"
            >
              <span className="text-3xl font-extrabold text-neon-orange/25 transition-colors group-hover:text-neon-orange">
                {s.num}
              </span>
              <h3 className="mt-2 text-lg font-bold text-neon-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neon-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}