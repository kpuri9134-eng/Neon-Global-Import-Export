import React, { useState, useRef } from 'react';
import { SearchCheck, ClipboardCheck, Ruler, Box, Eye, FileBadge } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const QA_ITEMS = [
  {
    title: 'Product Quality Inspection',
    icon: SearchCheck,
    desc: 'Coordinating visual and functional inspections against agreed commercial specifications.',
  },
  {
    title: 'Supplier Quality Review',
    icon: ClipboardCheck,
    desc: 'Gathering supplier quality procedures and production checklists prior to order confirmation.',
  },
  {
    title: 'Product Specification Checks',
    icon: Ruler,
    desc: 'Comparing product dimensions, materials, and labeling with buyer requirements.',
  },
  {
    title: 'Packaging Standards',
    icon: Box,
    desc: 'Reviewing export-grade cartons, palletization, and moisture protection for long transit.',
  },
  {
    title: 'Pre-shipment Inspection Coordination',
    icon: Eye,
    desc: 'Arranging independent third-party inspections prior to container sealing when requested.',
  },
  {
    title: 'Quality Documentation',
    icon: FileBadge,
    desc: 'Organizing inspection reports, photos, and packing records for buyer review.',
  },
];

export function QualityAssuranceSection() {
  const sectionRef = useRef(null);
  const [bgSpot, setBgSpot] = useState({ x: 50, y: 50, active: false });
  const [cardSpots, setCardSpots] = useState({});
  const [ripples, setRipples] = useState([]);

  const handleSectionMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setBgSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleCardMove = (title) => (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCardSpots((prev) => ({
      ...prev,
      [title]: {
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        active: true,
      },
    }));
  };

  const handleCardLeave = (title) => () => {
    setCardSpots((prev) => ({
      ...prev,
      [title]: { x: 50, y: 50, active: false },
    }));
  };

  const handleCardClick = (title) => (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setRipples((prev) => [...prev.slice(-14), { id, title, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 950);
  };

  return (
    <section
      ref={sectionRef}
      id="quality"
      onPointerMove={handleSectionMove}
      onPointerLeave={() => setBgSpot((s) => ({ ...s, active: false }))}
      className="relative overflow-hidden bg-white py-20"
    >
      <style>{`
        @keyframes qaBgDrift {
          0%, 100% { transform: translate3d(0%, 0%, 0) scale(1); }
          50% { transform: translate3d(4%, -3%, 0) scale(1.06); }
        }
        @keyframes qaShineSweep {
          0% { transform: translateX(-160%) skewX(-18deg); opacity: 0; }
          30% { opacity: 0.78; }
          100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
        }
        @keyframes qaEmitRing {
          0% { transform: translate(-50%, -50%) scale(0.15); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(3.4); opacity: 0; }
        }
        .qa-bg-orb {
          animation: qaBgDrift 10s ease-in-out infinite;
        }
        .qa-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .qa-card:hover {
          transform: translateY(-6px);
          border-color: rgba(249, 115, 22, 0.7);
          box-shadow: 0 22px 42px -18px rgba(249, 115, 22, 0.35);
        }
        .qa-card-sheen {
          transform: translateX(-160%) skewX(-18deg);
          opacity: 0;
        }
        .qa-card:hover .qa-card-sheen {
          animation: qaShineSweep 1.15s ease-out forwards;
        }
        .qa-emit-ring {
          animation: qaEmitRing 0.92s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Background ambient shine + pointer-following glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="qa-bg-orb absolute -inset-24"
          style={{
            background:
              'radial-gradient(circle at 15% 22%, rgba(249, 115, 22, 0.14), transparent 44%), radial-gradient(circle at 86% 76%, rgba(251, 191, 36, 0.16), transparent 46%), linear-gradient(135deg, rgba(255,247,237,0.7), rgba(255,255,255,0.4), rgba(224,242,254,0.35))',
          }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: bgSpot.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${bgSpot.x}% ${bgSpot.y}%, rgba(249, 115, 22, 0.16), rgba(251, 146, 60, 0.08) 42%, transparent 72%)`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 09 • Operational Standards"
          title="Quality Assurance"
          description="Practical quality checkpoints integrated into the sourcing and dispatch workflow."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {QA_ITEMS.map(({ title, icon: Icon, desc }, idx) => {
            const spot = cardSpots[title] || { x: 50, y: 50, active: false };
            const cardRipples = ripples.filter((r) => r.title === title);

            return (
              <div
                key={title}
                onPointerMove={handleCardMove(title)}
                onPointerLeave={handleCardLeave(title)}
                onClick={handleCardClick(title)}
                className="qa-card group relative cursor-pointer overflow-hidden rounded-2xl border border-neon-border bg-neon-offwhite/90 p-6 backdrop-blur-sm"
              >
                {/* Pointer-reactive shine emission */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spot.active ? 1 : 0,
                    background: `radial-gradient(250px circle at ${spot.x}% ${spot.y}%, rgba(249, 115, 22, 0.22), rgba(255, 255, 255, 0.55) 38%, transparent 72%)`,
                  }}
                />

                {/* Diagonal sheen sweep */}
                <div
                  aria-hidden="true"
                  className="qa-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                />

                {/* Click-emitted light rings */}
                {cardRipples.map((r) => (
                  <span
                    key={r.id}
                    aria-hidden="true"
                    className="qa-emit-ring pointer-events-none absolute h-24 w-24 rounded-full border-2 border-neon-orange/70 bg-orange-300/20"
                    style={{ left: r.x, top: r.y }}
                  />
                ))}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 text-xs font-bold tracking-widest text-neon-navy/20 transition-colors duration-300 group-hover:text-neon-orange"
                >
                  0{idx + 1}
                </span>

                <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-neon-orangeLight text-neon-orange transition-all duration-300 group-hover:scale-110 group-hover:bg-neon-orange group-hover:text-white group-hover:shadow-md group-hover:shadow-neon-orange/35">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="relative text-base font-bold text-neon-navy transition-colors duration-300 group-hover:text-neon-orangeDark">
                  {title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-neon-muted">
                  {desc}
                </p>

                <div className="relative mt-5 h-0.5 w-full overflow-hidden rounded-full bg-neon-border/60">
                  <span className="block h-full w-0 rounded-full bg-gradient-to-r from-neon-orange to-amber-400 transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}