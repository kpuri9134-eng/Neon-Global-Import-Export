import React, { useState } from 'react';
import { Briefcase, Globe, Award, MessageCircle, HeartHandshake, Clock, ArrowUp } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const BENEFITS = [
  {
    title: 'Professional Business Approach',
    icon: Briefcase,
    desc: 'Disciplined processes aligned with international corporate communication standards.',
    accent: 'from-amber-500/20 to-orange-500/5',
    iconTone: 'bg-amber-100 text-amber-700 group-hover:bg-neon-orange group-hover:text-white',
  },
  {
    title: 'Global Trade Connectivity',
    icon: Globe,
    desc: 'Coordinated linkages across suppliers, carriers, brokers, and buyers.',
    accent: 'from-sky-500/20 to-orange-500/5',
    iconTone: 'bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white',
  },
  {
    title: 'Quality-focused Operations',
    icon: Award,
    desc: 'Structured specification checks and export packaging readiness.',
    accent: 'from-emerald-500/20 to-orange-500/5',
    iconTone: 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
  },
  {
    title: 'Transparent Communication',
    icon: MessageCircle,
    desc: 'Clear commercial documentation and timely status updates.',
    accent: 'from-indigo-500/20 to-orange-500/5',
    iconTone: 'bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white',
  },
  {
    title: 'Customer-oriented Solutions',
    icon: HeartHandshake,
    desc: 'Flexible trade coordination shaped around your product and volume needs.',
    accent: 'from-rose-500/20 to-orange-500/5',
    iconTone: 'bg-rose-100 text-rose-700 group-hover:bg-rose-600 group-hover:text-white',
  },
  {
    title: 'Reliable Business Coordination',
    icon: Clock,
    desc: 'Consistent follow-through from initial enquiry to final delivery handover.',
    accent: 'from-orange-500/25 to-amber-400/5',
    iconTone: 'bg-orange-100 text-neon-orangeDark group-hover:bg-neon-orange group-hover:text-white',
  },
];

export function WhyChooseNeonSection() {
  const [spot, setSpot] = useState({});

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMouseMove = (e, title) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot((prev) => ({ ...prev, [title]: { x, y } }));
  };

  return (
    <section id="why-neon" className="relative overflow-hidden bg-neon-offwhite py-20">
      <style>{`
        @keyframes whyBgFloat {
          0%, 100% { transform: translate3d(0%, 0%, 0) scale(1); }
          50% { transform: translate3d(-4%, 3%, 0) scale(1.06); }
        }
        @keyframes whyCardLift {
          0%, 100% { transform: translateY(-7px); }
          50% { transform: translateY(-11px); }
        }
        @keyframes whySheen {
          0% { transform: translateX(-150%) skewX(-18deg); opacity: 0; }
          35% { opacity: 0.7; }
          100% { transform: translateX(280%) skewX(-18deg); opacity: 0; }
        }
        @keyframes topArrowLaunch {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        .why-bg-orb {
          animation: whyBgFloat 11s ease-in-out infinite;
        }
        .why-card:hover {
          animation: whyCardLift 2.4s ease-in-out infinite;
        }
        .why-card-sheen {
          transform: translateX(-150%) skewX(-18deg);
          opacity: 0;
        }
        .why-card:hover .why-card-sheen {
          animation: whySheen 1.15s ease-out forwards;
        }
        .top-btn:hover .top-btn-arrow {
          animation: topArrowLaunch 0.75s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="why-bg-orb absolute -inset-24"
          style={{
            background:
              'radial-gradient(circle at 15% 20%, rgba(249, 115, 22, 0.14), transparent 42%), radial-gradient(circle at 85% 80%, rgba(15, 23, 42, 0.06), transparent 45%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 14 • Value Proposition"
          title="Why Businesses Choose NEON"
          description="Built around transparency, coordination, and practical execution for cross-border trade."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ title, icon: Icon, desc, accent, iconTone }, idx) => {
            const pos = spot[title] || { x: 180, y: 80 };
            return (
              <div
                key={title}
                onMouseMove={(e) => handleMouseMove(e, title)}
                className="why-card group relative overflow-hidden rounded-2xl border border-neon-border bg-white p-6 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-neon-orange/60 hover:shadow-xl hover:shadow-orange-500/10"
              >
                {/* Soft gradient wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Pointer spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, rgba(249, 115, 22, 0.14), transparent 70%)`,
                  }}
                />

                {/* Sweep shine */}
                <div
                  aria-hidden="true"
                  className="why-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                />

                {/* Card index tag */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 text-xs font-bold tracking-widest text-neon-navy/20 transition-colors duration-300 group-hover:text-neon-orange"
                >
                  0{idx + 1}
                </span>

                <div
                  className={`relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md ${iconTone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="relative text-base font-bold text-neon-navy transition-colors duration-300 group-hover:text-neon-orangeDark">
                  {title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-neon-muted">
                  {desc}
                </p>

                {/* Bottom accent bar */}
                <div className="relative mt-5 h-0.5 w-full overflow-hidden rounded-full bg-neon-border/60">
                  <span className="block h-full w-0 rounded-full bg-gradient-to-r from-neon-orange to-amber-400 transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="top-btn inline-flex items-center gap-2 rounded-full bg-neon-orange px-6 py-3 text-sm font-semibold text-white shadow-md shadow-neon-orange/25 transition-all duration-200 hover:-translate-y-1 hover:bg-neon-orangeDark hover:shadow-lg hover:shadow-neon-orange/35 active:translate-y-0"
          >
            <ArrowUp className="top-btn-arrow h-4 w-4" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </section>
  );
}