import React from 'react';
import { ShieldAlert, TrendingUp, Layers, MessageSquare, Users2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const PILLARS = [
  { title: 'Structured Supplier Information', icon: ShieldAlert, desc: 'Documented supplier profiles gathered during enquiry coordination. Independent verification status is always clearly disclosed.' },
  { title: 'Competitive Sourcing Opportunities', icon: TrendingUp, desc: 'Side-by-side comparison of commercial quotations across relevant regions and supplier categories.' },
  { title: 'Multiple Product Categories', icon: Layers, desc: 'Flexible sourcing support spanning agricultural, industrial, textile, electronic, and consumer sectors.' },
  { title: 'Professional Supplier Coordination', icon: MessageSquare, desc: 'Clear communication checkpoints to keep buyer specifications and factory schedules aligned.' },
  { title: 'Transparent Procurement Communication', icon: Users2, desc: 'Open reporting on lead times, commercial terms, and shipment readiness without hidden surprises.' },
];

export function ProcurementNetworkSection() {
  return (
    <section id="procurement-network" className="relative overflow-hidden bg-neon-navy py-20 text-white">
      <style>{`
        @keyframes pillarFloat {
          0%, 100% { transform: translateY(-6px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes bgSheen {
          0% { transform: translateX(-65%) rotate(12deg); opacity: 0.2; }
          50% { opacity: 0.55; }
          100% { transform: translateX(65%) rotate(12deg); opacity: 0.2; }
        }
        @keyframes cardShine {
          0% { transform: translateX(-140%) skewX(-18deg); }
          100% { transform: translateX(240%) skewX(-18deg); }
        }
        .pillar-float:hover {
          animation: pillarFloat 2.2s ease-in-out infinite;
        }
        .bg-sheen {
          animation: bgSheen 9s ease-in-out infinite;
        }
        .card-shine {
          transform: translateX(-140%) skewX(-18deg);
          transition: transform 0.75s ease;
        }
        .pillar-float:hover .card-shine {
          animation: cardShine 0.9s ease forwards;
        }
      `}</style>

      {/* Shiny animated background layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(249, 115, 22, 0.22), transparent 45%), radial-gradient(circle at 80% 70%, rgba(251, 146, 60, 0.16), transparent 50%)',
          }}
        />
        <div
          className="bg-sheen absolute -inset-y-24 -left-1/2 w-[180%]"
          style={{
            background:
              'linear-gradient(90deg, transparent 35%, rgba(255, 255, 255, 0.08) 50%, transparent 65%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 06 • Network Advantage"
          title="Why Choose Our Procurement Network?"
          description="Practical sourcing coordination focused on clarity, responsiveness, and transparent communication."
          dark
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map(({ title, icon: Icon, desc }) => (
            <div
              key={title}
              className="pillar-float group relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 ease-out hover:border-neon-orange/70 hover:bg-white/10 hover:shadow-xl hover:shadow-neon-orange/20"
            >
              <div
                aria-hidden="true"
                className="card-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-neon-orange text-white shadow-md shadow-neon-orange/30 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="relative text-sm font-bold text-white">{title}</h3>
              <p className="relative mt-2 text-xs leading-relaxed text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}