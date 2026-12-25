import React, { useState } from 'react';
import { FileText, PackageCheck, Award, Anchor, FolderKanban, BookOpen } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const DOCS = [
  {
    title: 'Commercial Invoice',
    icon: FileText,
    desc: 'Primary billing document detailing buyer, seller, item descriptions, quantities, and transaction value.',
    tint: 'rgba(249, 115, 22, 0.22)',
    wash: 'linear-gradient(135deg, rgba(255, 247, 237, 0.96) 0%, rgba(255, 237, 213, 0.85) 100%)',
    border: 'rgba(249, 115, 22, 0.65)',
    iconBg: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Packing List',
    icon: PackageCheck,
    desc: 'Itemized breakdown of package counts, weights, dimensions, and shipping marks for cargo handling.',
    tint: 'rgba(14, 165, 233, 0.22)',
    wash: 'linear-gradient(135deg, rgba(240, 249, 255, 0.96) 0%, rgba(224, 242, 254, 0.85) 100%)',
    border: 'rgba(14, 165, 233, 0.65)',
    iconBg: 'bg-sky-100 text-sky-600',
  },
  {
    title: 'Certificate of Origin',
    icon: Award,
    desc: 'Official declaration indicating the country where goods were manufactured or processed.',
    tint: 'rgba(16, 185, 129, 0.22)',
    wash: 'linear-gradient(135deg, rgba(236, 253, 245, 0.96) 0%, rgba(209, 250, 229, 0.85) 100%)',
    border: 'rgba(16, 185, 129, 0.65)',
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
  {
    title: 'Bill of Lading / Airway Bill',
    icon: Anchor,
    desc: 'Core transport contract and receipt issued by the ocean or air carrier for cargo movement.',
    tint: 'rgba(99, 102, 241, 0.22)',
    wash: 'linear-gradient(135deg, rgba(238, 242, 255, 0.96) 0%, rgba(224, 231, 255, 0.85) 100%)',
    border: 'rgba(99, 102, 241, 0.65)',
    iconBg: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Export & Import Documentation',
    icon: FolderKanban,
    desc: 'Coordinated shipping instructions, declarations, and commercial paperwork aligned to the trade lane.',
    tint: 'rgba(236, 72, 153, 0.2)',
    wash: 'linear-gradient(135deg, rgba(253, 242, 248, 0.96) 0%, rgba(252, 231, 243, 0.85) 100%)',
    border: 'rgba(236, 72, 153, 0.62)',
    iconBg: 'bg-pink-100 text-pink-600',
  },
  {
    title: 'Trade Documentation Guidance',
    icon: BookOpen,
    desc: 'General checklist guidance to help parties prepare complete documentation before dispatch.',
    tint: 'rgba(234, 179, 8, 0.24)',
    wash: 'linear-gradient(135deg, rgba(254, 252, 232, 0.96) 0%, rgba(254, 249, 195, 0.85) 100%)',
    border: 'rgba(234, 179, 8, 0.68)',
    iconBg: 'bg-amber-100 text-amber-700',
  },
];

export function DocumentationSection() {
  const [spots, setSpots] = useState({});

  const handleMove = (title) => (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpots((prev) => ({
      ...prev,
      [title]: {
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        active: true,
      },
    }));
  };

  const handleLeave = (title) => () => {
    setSpots((prev) => ({
      ...prev,
      [title]: { x: 50, y: 50, active: false },
    }));
  };

  return (
    <section id="documentation" className="bg-white py-20">
      <style>{`
        @keyframes docSheen {
          0% { transform: translateX(-160%) skewX(-18deg); opacity: 0; }
          30% { opacity: 0.75; }
          100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
        }
        .doc-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .doc-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 36px -18px rgba(15, 23, 42, 0.24);
        }
        .doc-card-sheen {
          transform: translateX(-160%) skewX(-18deg);
          opacity: 0;
        }
        .doc-card:hover .doc-card-sheen {
          animation: docSheen 1.1s ease-out forwards;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 07 • Paperwork & Readiness"
          title="Documentation & Compliance"
          description="Accurate international trade paperwork is essential for smooth customs clearance and timely cargo release."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOCS.map(({ title, icon: Icon, desc, tint, wash, border, iconBg }) => {
            const spot = spots[title] || { x: 50, y: 50, active: false };

            return (
              <div
                key={title}
                onPointerMove={handleMove(title)}
                onPointerLeave={handleLeave(title)}
                style={{
                  borderColor: spot.active ? border : undefined,
                }}
                className="doc-card group relative flex gap-4 overflow-hidden rounded-2xl border border-neon-border bg-white p-6"
              >
                {/* Soft color fill across the box on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spot.active ? 1 : 0,
                    background: wash,
                  }}
                />

                {/* Pointer-following light shine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spot.active ? 1 : 0,
                    background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, ${tint}, rgba(255, 255, 255, 0.55) 45%, transparent 75%)`,
                  }}
                />

                {/* Diagonal sheen sweep */}
                <div
                  aria-hidden="true"
                  className="doc-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                />

                <div
                  className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="relative">
                  <h3 className="text-base font-bold text-neon-navy">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neon-muted">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}