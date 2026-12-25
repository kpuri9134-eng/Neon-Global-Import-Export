import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Users, ShoppingCart, FileText, ShieldCheck, Ship, Warehouse, Truck, ArrowRight, ArrowDown,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const STAGES = [
  { label: 'Product Sourcing', icon: Search },
  { label: 'Supplier Coordination', icon: Users },
  { label: 'Purchase Management', icon: ShoppingCart },
  { label: 'Export Documentation', icon: FileText },
  { label: 'Customs Coordination', icon: ShieldCheck },
  { label: 'International Shipping', icon: Ship },
  { label: 'Warehousing', icon: Warehouse },
  { label: 'Final Delivery', icon: Truck },
];

export function SupplyChainSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const sectionRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 1250);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const rowOne = STAGES.slice(0, 4);
  const rowTwo = STAGES.slice(4, 8);
  const isBridgeActive = activeIdx === 3 || activeIdx === 4;
  const progressPercent = Math.round(((activeIdx + 1) / STAGES.length) * 100);

  const renderStageCard = (stage, idx, showRightArrow) => {
    const { label, icon: Icon } = stage;
    const isActive = idx === activeIdx;
    const isCompleted = idx < activeIdx;
    const isOutgoingFlow = idx === activeIdx || idx === (activeIdx - 1 + STAGES.length) % STAGES.length;

    return (
      <div
        key={label}
        onClick={() => setActiveIdx(idx)}
        className={`stage-card group relative flex cursor-pointer items-center gap-4 overflow-visible rounded-xl border p-4 transition-all duration-500 ${
          isActive
            ? '-translate-y-1.5 border-neon-orange bg-orange-50/95 shadow-xl ring-2 ring-neon-orange/35'
            : isCompleted
              ? 'border-neon-orange/45 bg-white/95 shadow-sm hover:-translate-y-0.5 hover:border-neon-orange/70'
              : 'border-neon-border bg-white/90 shadow-sm hover:-translate-y-0.5 hover:border-neon-orange/60'
        }`}
      >
        {/* Subtle card shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
        >
          <span
            className={`stage-sheen absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent ${
              isActive ? 'stage-sheen-active' : ''
            }`}
          />
        </div>

        <span
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white transition-transform duration-500 ${
            isActive ? 'scale-110 bg-neon-orange shadow-md shadow-neon-orange/40' : 'bg-neon-orange/85'
          }`}
        >
          {isActive && (
            <span
              aria-hidden="true"
              className="pulse-ring absolute inset-0 rounded-lg border-2 border-neon-orange"
            />
          )}
          {String(idx + 1).padStart(2, '0')}
        </span>

        <div className="relative min-w-0 flex-1">
          <Icon
            className={`mb-1 h-4 w-4 transition-all duration-300 ${
              isActive ? 'scale-110 text-neon-orangeDark' : 'text-neon-orange'
            }`}
          />
          <p className="truncate text-sm font-semibold text-neon-navy">{label}</p>
        </div>

        {showRightArrow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 top-1/2 hidden -translate-y-1/2 items-center lg:flex"
          >
            <div className="relative h-1.5 w-4 overflow-hidden rounded-full bg-neon-orange/20">
              {isOutgoingFlow && (
                <span className="flow-beam-x block h-full w-2.5 rounded-full bg-neon-orange" />
              )}
            </div>
            <div
              className={`-ml-1 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                isActive
                  ? 'arrow-pop-x border-neon-orange bg-neon-orange text-white shadow-md shadow-neon-orange/40'
                  : 'border-neon-orange/30 bg-white text-neon-orange/70'
              }`}
            >
              <ArrowRight className="h-4 w-4 stroke-[2.75]" />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="supply-chain"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative overflow-hidden bg-neon-offwhite py-20"
    >
      <style>{`
        @keyframes flowBeamX {
          0% { transform: translateX(-120%); opacity: 0.25; }
          50% { opacity: 1; }
          100% { transform: translateX(240%); opacity: 0.25; }
        }
        @keyframes flowBeamY {
          0% { transform: translateY(-120%); opacity: 0.25; }
          50% { opacity: 1; }
          100% { transform: translateY(240%); opacity: 0.25; }
        }
        @keyframes arrowPopX {
          0%, 100% { transform: translateX(0) scale(1); }
          50% { transform: translateX(4px) scale(1.15); }
        }
        @keyframes arrowPopY {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(4px) scale(1.15); }
        }
        @keyframes auroraDrift {
          0%, 100% { transform: translate3d(0%, 0%, 0) scale(1); opacity: 0.55; }
          50% { transform: translate3d(6%, -4%, 0) scale(1.08); opacity: 0.85; }
        }
        @keyframes sheenSweep {
          0% { transform: translateX(-160%) skewX(-20deg); opacity: 0; }
          35% { opacity: 0.85; }
          100% { transform: translateX(320%) skewX(-20deg); opacity: 0; }
        }
        @keyframes badgePing {
          0% { transform: scale(1); opacity: 0.75; }
          100% { transform: scale(1.45); opacity: 0; }
        }
        .flow-beam-x {
          animation: flowBeamX 1.1s ease-in-out infinite;
        }
        .flow-beam-y {
          animation: flowBeamY 1.1s ease-in-out infinite;
        }
        .arrow-pop-x {
          animation: arrowPopX 1.1s ease-in-out infinite;
        }
        .arrow-pop-y {
          animation: arrowPopY 1.1s ease-in-out infinite;
        }
        .aurora-layer {
          animation: auroraDrift 10s ease-in-out infinite;
        }
        .stage-sheen {
          transform: translateX(-160%) skewX(-20deg);
          opacity: 0;
        }
        .stage-sheen-active,
        .stage-card:hover .stage-sheen {
          animation: sheenSweep 1.35s ease-in-out infinite;
        }
        .pulse-ring {
          animation: badgePing 1.35s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* Shiny animated background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="aurora-layer absolute -inset-24"
          style={{
            background:
              'radial-gradient(circle at 18% 25%, rgba(249, 115, 22, 0.16), transparent 42%), radial-gradient(circle at 82% 70%, rgba(251, 146, 60, 0.18), transparent 46%), linear-gradient(125deg, rgba(255,255,255,0.65), rgba(255,247,237,0.45), rgba(254,215,170,0.22))',
          }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(249, 115, 22, 0.13), transparent 68%)`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 10 • Supply Chain Flow"
          title="End-to-End Logistics Supply Chain Operations"
          description="Eight coordinated stages connecting origin sourcing through international transit to final delivery."
        />

        {/* Live stage readout & pause toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neon-orange/25 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-neon-orange shadow-sm shadow-neon-orange" />
            <span className="text-xs font-semibold uppercase tracking-wider text-neon-muted">
              Active Stage {String(activeIdx + 1).padStart(2, '0')} / 08
            </span>
            <span className="text-sm font-bold text-neon-navy">
              {STAGES[activeIdx].label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden h-2 w-32 overflow-hidden rounded-full bg-orange-100 sm:block">
              <div
                className="h-full rounded-full bg-gradient-to-r from-neon-orange to-amber-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-full border border-neon-orange/35 bg-orange-50 px-3 py-1 text-xs font-semibold text-neon-orangeDark transition-colors hover:bg-neon-orange hover:text-white"
            >
              {paused ? 'Resume Flow' : 'Pause Flow'}
            </button>
          </div>
        </div>

        {/* Row 1: 01 -> 02 -> 03 -> 04 */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {rowOne.map((stage, i) => renderStageCard(stage, i, i < rowOne.length - 1))}
        </div>

        {/* L-shaped bridge from 04 down and left into 05 (no arrow pointing at 08) */}
        <div aria-hidden="true" className="relative hidden h-12 lg:block">
          <div
            className={`absolute right-[12.5%] top-0 h-6 w-1.5 translate-x-1/2 overflow-hidden rounded-full ${
              isBridgeActive ? 'bg-neon-orange' : 'bg-neon-orange/25'
            }`}
          >
            {isBridgeActive && (
              <span className="flow-beam-y block h-3 w-full rounded-full bg-white/80" />
            )}
          </div>
          <div
            className={`absolute left-[12.5%] right-[12.5%] top-6 h-1.5 overflow-hidden rounded-full ${
              isBridgeActive ? 'bg-neon-orange' : 'bg-neon-orange/25'
            }`}
          >
            {isBridgeActive && (
              <span className="flow-beam-x block h-full w-10 rounded-full bg-white/80" />
            )}
          </div>
          <div
            className={`absolute left-[12.5%] top-6 flex h-6 -translate-x-1/2 flex-col items-center ${
              isBridgeActive ? 'arrow-pop-y text-neon-orange' : 'text-neon-orange/70'
            }`}
          >
            <div className="h-2.5 w-1.5 rounded-full bg-current" />
            <ArrowDown className="-mt-1.5 h-5 w-5 stroke-[2.75]" />
          </div>
        </div>

        {/* Row 2: 05 -> 06 -> 07 -> 08 */}
        <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {rowTwo.map((stage, i) => {
            const idx = i + 4;
            return renderStageCard(stage, idx, i < rowTwo.length - 1);
          })}
        </div>
      </div>
    </section>
  );
}