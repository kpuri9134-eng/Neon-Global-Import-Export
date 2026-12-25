import React, { useState } from 'react';
import { Ship, Plane, Truck, Warehouse, FileCheck2, ArrowRight, X } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const SERVICES = [
  {
    title: 'Sea Freight',
    icon: Ship,
    animClass: 'service-icon-ship',
    badgeClass: 'bg-sky-100 text-sky-600 ring-1 ring-sky-200 group-hover:bg-sky-500 group-hover:text-white',
    description: 'Coordinated ocean freight solutions for full-container and consolidated international cargo.',
    benefits: ['FCL & LCL shipment options', 'Port-to-port & door-to-port coordination', 'Structured sailing schedule updates'],
  },
  {
    title: 'Air Freight',
    icon: Plane,
    animClass: 'service-icon-plane',
    badgeClass: 'bg-indigo-100 text-indigo-600 ring-1 ring-indigo-200 group-hover:bg-indigo-500 group-hover:text-white',
    description: 'Time-sensitive air cargo coordination for urgent, high-value, and priority business consignments.',
    benefits: ['Priority cargo routing support', 'Airport handling coordination', 'Consolidated air shipment options'],
  },
  {
    title: 'Land Transportation',
    icon: Truck,
    animClass: 'service-icon-truck',
    badgeClass: 'bg-amber-100 text-amber-600 ring-1 ring-amber-200 group-hover:bg-amber-500 group-hover:text-white',
    description: 'Reliable inland trucking and cross-border road freight connecting factories, warehouses, and ports.',
    benefits: ['First-mile & last-mile pickup', 'Containerized haulage coordination', 'Scheduled dispatch management'],
  },
  {
    title: 'Warehouse & Distribution',
    icon: Warehouse,
    animClass: 'service-icon-warehouse',
    badgeClass: 'bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200 group-hover:bg-emerald-500 group-hover:text-white',
    description: 'Organized cargo storage, consolidation, inventory handling, and regional distribution support.',
    benefits: ['Short- and long-term storage', 'Palletizing & repackaging support', 'Order dispatch coordination'],
  },
  {
    title: 'Customs Clearance',
    icon: FileCheck2,
    animClass: 'service-icon-customs',
    badgeClass: 'bg-orange-100 text-orange-600 ring-1 ring-orange-200 group-hover:bg-neon-orange group-hover:text-white',
    description: 'Structured customs documentation and regulatory coordination to minimize border delays.',
    benefits: ['Import & export filing coordination', 'HS code classification guidance', 'Duty & tax documentation support'],
  },
];

export function ServicesSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="services" className="bg-white py-20">
      <style>{`
        @keyframes shipSail {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          25% { transform: translate(3px, -2px) rotate(3deg); }
          50% { transform: translate(0px, 1.5px) rotate(0deg); }
          75% { transform: translate(-3px, -1px) rotate(-3deg); }
        }
        @keyframes planeFly {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(4px, -4px) rotate(8deg); }
        }
        @keyframes truckCruise {
          0%, 100% { transform: translateX(0px) translateY(0px); }
          30% { transform: translateX(4px) translateY(-1px); }
          60% { transform: translateX(1px) translateY(1px); }
          85% { transform: translateX(-2px) translateY(0px); }
        }
        @keyframes warehousePulse {
          0%, 100% { transform: scale(1) translateY(0px); }
          50% { transform: scale(1.12) translateY(-2px); }
        }
        @keyframes customsScan {
          0%, 100% { transform: rotate(0deg) scale(1); }
          35% { transform: rotate(-8deg) scale(1.1); }
          70% { transform: rotate(8deg) scale(1.1); }
        }

        .service-icon-ship {
          animation: shipSail 2.8s ease-in-out infinite;
        }
        .service-icon-plane {
          animation: planeFly 2.4s ease-in-out infinite;
        }
        .service-icon-truck {
          animation: truckCruise 2.2s ease-in-out infinite;
        }
        .service-icon-warehouse {
          animation: warehousePulse 2.6s ease-in-out infinite;
        }
        .service-icon-customs {
          animation: customsScan 2.5s ease-in-out infinite;
        }

        .group:hover .service-icon-ship {
          animation-duration: 1.2s;
        }
        .group:hover .service-icon-plane {
          animation-duration: 1s;
        }
        .group:hover .service-icon-truck {
          animation-duration: 0.9s;
        }
        .group:hover .service-icon-warehouse {
          animation-duration: 1.1s;
        }
        .group:hover .service-icon-customs {
          animation-duration: 1.1s;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 03 • Core Capabilities"
          title="Our Comprehensive Services"
          description="Integrated export, import, and logistics coordination designed for reliable cross-border trade operations."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, icon: Icon, animClass, badgeClass, description, benefits }) => (
            <div
              key={title}
              className="group flex flex-col rounded-2xl border border-neon-orange/25 bg-orange-50/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-neon-orange/60 hover:bg-orange-50 hover:shadow-md"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md ${badgeClass}`}
              >
                <Icon className={`h-6 w-6 ${animClass}`} />
              </div>
              <h3 className="text-lg font-bold text-neon-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neon-muted">{description}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-neon-text">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-orange" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSelected({ title, description, benefits, animClass, badgeClass })}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neon-orange hover:text-neon-orangeDark"
              >
                Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-neon-navy/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-orange-50/95 p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-neon-muted hover:bg-neon-orangeLight hover:text-neon-navy"
              aria-label="Close service details"
            >
              <X className="h-5 w-5" />
            </button>
            {selected.icon && (
              <div
                className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${selected.badgeClass}`}
              >
                <selected.icon className={`h-6 w-6 ${selected.animClass}`} />
              </div>
            )}
            <span className="text-xs font-semibold uppercase tracking-wider text-neon-orange">
              Service Overview
            </span>
            <h3 className="mt-1 text-2xl font-bold text-neon-navy">{selected.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-neon-muted">{selected.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-neon-text">
              {selected.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neon-orange" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-neon-border px-4 py-2 text-sm font-semibold text-neon-navy"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-neon-orange px-4 py-2 text-sm font-semibold text-white hover:bg-neon-orangeDark"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}