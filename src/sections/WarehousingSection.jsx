import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const POINTS = [
  'Warehouse Coordination for inbound and outbound cargo',
  'Inventory Handling, sorting, and palletization',
  'Cargo Storage aligned to shipment schedules',
  'Distribution Management across regional routes',
  'Shipment Tracking Coordination & status updates',
];

export function WarehousingSection() {
  return (
    <section id="warehousing" className="bg-neon-orangeLight/60 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-neon-border bg-white shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80"
            alt="Organized international warehouse and distribution facility"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Section 12 • Storage & Fulfillment"
            title="Warehousing & Distribution"
            description="Structured storage and distribution coordination to bridge international freight and final market delivery."
          />
          <ul className="space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-medium text-neon-navy">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neon-orange" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
