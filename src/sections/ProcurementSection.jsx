import React, { useState } from 'react';
import { Globe2, PackageSearch, Users, Handshake, ClipboardList, Boxes } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const ITEMS = [
  { title: 'Global Supplier Sourcing', icon: Globe2, desc: 'Identifying capable international manufacturers and exporters aligned with your target specifications.' },
  { title: 'Product Procurement', icon: PackageSearch, desc: 'Structured coordination of product samples, specification sheets, and commercial proposals.' },
  { title: 'Supplier Identification', icon: Users, desc: 'Shortlisting potential suppliers based on product capability, capacity, and export readiness.' },
  { title: 'Price Negotiation Support', icon: Handshake, desc: 'Supporting transparent commercial discussions around unit pricing, MOQs, and payment terms.' },
  { title: 'Purchase Coordination', icon: ClipboardList, desc: 'Aligning purchase orders, production timelines, and dispatch readiness across parties.' },
  { title: 'Bulk Order Procurement', icon: Boxes, desc: 'Managing multi-SKU and container-scale orders with organized scheduling and communication.' },
];

export function ProcurementSection() {
  const [tilt, setTilt] = useState({});

  const handleMouseMove = (e, title) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    setTilt((prev) => ({
      ...prev,
      [title]: {
        transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`,
        spotX: `${x}px`,
        spotY: `${y}px`,
      },
    }));
  };

  const handleMouseLeave = (title) => {
    setTilt((prev) => ({
      ...prev,
      [title]: {
        transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        spotX: '50%',
        spotY: '50%',
      },
    }));
  };

  return (
    <section id="procurement" className="bg-white py-20">
      <style>{`
        @keyframes iconOrbit {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-2px) rotate(6deg); }
        }
        .procurement-card:hover .icon-badge {
          animation: iconOrbit 1.4s ease-in-out infinite;
        }
        .procurement-card::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: radial-gradient(
            260px circle at var(--spot-x, 50%) var(--spot-y, 50%),
            rgba(249, 115, 22, 0.55),
            transparent 65%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.25s ease;
          pointer-events: none;
        }
        .procurement-card:hover::before {
          opacity: 1;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 05 • Sourcing & Buying"
          title="Procurement Solutions"
          description="Structured sourcing support designed to streamline supplier engagement from enquiry to purchase order."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ title, icon: Icon, desc }, idx) => {
            const cardTilt = tilt[title] || {};
            return (
              <div
                key={title}
                onMouseMove={(e) => handleMouseMove(e, title)}
                onMouseLeave={() => handleMouseLeave(title)}
                style={{
                  transform: cardTilt.transform || 'perspective(900px) rotateX(0deg) rotateY(0deg)',
                  '--spot-x': cardTilt.spotX || '50%',
                  '--spot-y': cardTilt.spotY || '50%',
                }}
                className="procurement-card group relative overflow-hidden rounded-2xl border border-neon-border bg-neon-offwhite p-6 transition-[box-shadow,border-color,background-color,transform] duration-200 ease-out hover:border-neon-orange/40 hover:bg-white hover:shadow-xl hover:shadow-orange-500/10"
              >
                {/* Mouse-tracking radial glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(249, 115, 22, 0.12), transparent 70%)',
                  }}
                />

                {/* Corner index watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 text-xs font-bold tracking-widest text-neon-navy/25 transition-colors duration-300 group-hover:text-neon-orange"
                >
                  0{idx + 1}
                </span>

                <div className="icon-badge relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-neon-navy text-white shadow-sm transition-colors duration-300 group-hover:bg-neon-orange">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="relative text-base font-bold text-neon-navy transition-colors duration-300 group-hover:text-neon-orangeDark">
                  {title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-neon-muted">
                  {desc}
                </p>

                {/* Bottom progress sweep */}
                <div className="relative mt-5 h-0.5 w-full overflow-hidden rounded-full bg-neon-border/70">
                  <span className="block h-full w-0 rounded-full bg-neon-orange transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}