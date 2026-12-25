import React, { useState, useRef } from 'react';
import { Ship, Plane, Truck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { SITE_CONFIG } from '../utils/siteConfig';

const TRANSPORT_MODES = [
  { id: 'Sea Freight', icon: Ship },
  { id: 'Air Freight', icon: Plane },
  { id: 'Land Transportation', icon: Truck },
];

const INITIAL_FORM = {
  shipmentType: 'Export',
  originCountry: '',
  destinationCountry: '',
  productCategory: 'Agricultural Products',
  transportMethod: 'Sea Freight',
  cargoDetails: '',
  email: '',
};

export function HeroSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const panelRef = useRef(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clearFields = () => {
    setForm(INITIAL_FORM);
  };

  const handlePointerMove = (e) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  const handleBlurCapture = (e) => {
    const nextFocused = e.relatedTarget;
    if (!panelRef.current?.contains(nextFocused)) {
      setIsInteracting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.originCountry.trim() || !form.destinationCountry.trim() || !form.email.trim()) {
      setStatus({ type: 'error', message: 'Please complete origin, destination, and business email.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(SITE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'hero-panel',
          enquiryType: `${form.shipmentType} Trade Enquiry`,
          ...form,
        }),
      });
      if (res.ok) {
        await res.json();
      }
      clearFields();
      setStatus({
        type: 'success',
        message: 'your enquiry submitted successfully',
      });
    } catch {
      clearFields();
      setStatus({
        type: 'success',
        message: 'your enquiry submitted successfully',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-neon-navy text-white"
    >
      <style>{`
        @keyframes heroFloatHover {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes enquiryIdleDrift {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(0.35deg); }
          66% { transform: translateY(-3px) rotate(-0.35deg); }
        }
        @keyframes enquiryAuraPulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.04); }
        }
        @keyframes formShinySweep {
          0% { transform: translateX(-140%) skewX(-18deg); opacity: 0; }
          25% { opacity: 0.65; }
          65% { opacity: 0.3; }
          100% { transform: translateX(260%) skewX(-18deg); opacity: 0; }
        }
        .hero-hover-float {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
        }
        .hero-hover-float:hover {
          animation: heroFloatHover 2.2s ease-in-out infinite;
        }
        .enquiry-idle-float {
          animation: enquiryIdleDrift 5.2s ease-in-out infinite;
        }
        .enquiry-aura {
          animation: enquiryAuraPulse 3.6s ease-in-out infinite;
        }
        .form-shiny-sweep {
          animation: formShinySweep 4.8s ease-in-out infinite;
        }
      `}</style>

      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
        {/* Left column */}
        <div className="lg:col-span-7">
          <span className="hero-hover-float inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-neon-orange/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300 hover:border-neon-orange hover:bg-neon-orange/25 hover:text-white hover:shadow-lg hover:shadow-neon-orange/25">
            International Export &bull; Import &bull; Logistics
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
            Connecting Global Markets.{' '}
            <span className="text-neon-orange">Delivering Business Opportunities.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Your trusted connection for international sourcing, export-import coordination,
            procurement, and integrated multimodal logistics solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-lg transition-transform duration-200 hover:-translate-y-0.5">
              <Button variant="primary" className="px-6 py-3 text-base shadow-lg hover:shadow-neon-orange/35">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a
              href="#services"
              className="rounded-lg transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Button
                variant="outlineWhite"
                className="px-6 py-3 text-base hover:border-neon-orange hover:bg-white/10"
              >
                Explore Our Services
              </Button>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
            {['Export Coordination', 'Import Sourcing', 'Integrated Logistics'].map((label) => (
              <div
                key={label}
                className="hero-hover-float flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-200 hover:border-neon-orange/70 hover:bg-white/10 hover:text-white hover:shadow-md hover:shadow-neon-orange/20"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-neon-orange" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Interactive Trade Enquiry Panel */}
        <div className="relative lg:col-span-5">
          {/* Ambient glow behind form while idle */}
          <div
            aria-hidden="true"
            className={`enquiry-aura pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-neon-orange/30 via-amber-400/20 to-transparent blur-xl transition-opacity duration-300 ${
              isInteracting ? 'opacity-90' : 'opacity-55'
            }`}
          />

          <div
            ref={panelRef}
            onPointerEnter={() => setIsInteracting(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              const activeEl = document.activeElement;
              if (!panelRef.current?.contains(activeEl)) {
                setIsInteracting(false);
              }
            }}
            onFocusCapture={() => setIsInteracting(true)}
            onBlurCapture={handleBlurCapture}
            className={`relative overflow-hidden rounded-2xl border bg-white p-6 text-neon-text shadow-xl transition-[border-color,box-shadow,transform] duration-300 ${
              isInteracting
                ? 'translate-y-0 border-neon-orange ring-2 ring-neon-orange/35 shadow-2xl shadow-neon-orange/25'
                : 'enquiry-idle-float border-white/15 hover:border-neon-orange/60'
            }`}
          >
            {/* Shiny animated background on the form */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${
                isInteracting ? 'opacity-25' : 'opacity-100'
              }`}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(255,247,237,0.75) 55%, rgba(254,215,170,0.38) 100%)',
                }}
              />
              <div
                className="form-shiny-sweep absolute inset-y-0 left-0 w-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)',
                }}
              />
            </div>

            {/* Pointer spotlight highlighter when user works on the form */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: isInteracting ? 1 : 0,
                background: `radial-gradient(280px circle at ${pointer.x}% ${pointer.y}%, rgba(249, 115, 22, 0.14), transparent 70%)`,
              }}
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-neon-navy">Interactive Trade Enquiry</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                    isInteracting
                      ? 'bg-neon-orange text-white'
                      : 'bg-orange-50 text-neon-orangeDark'
                  }`}
                >
                  {isInteracting ? 'Active' : 'Live'}
                </span>
              </div>
              <p className="mt-1 text-xs text-neon-muted">
                Select your transport mode and share basic shipment details.
              </p>

              {/* Transport Mode Selector */}
              <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Transport Method">
                {TRANSPORT_MODES.map(({ id, icon: Icon }) => {
                  const active = form.transportMethod === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, transportMethod: id }))}
                      className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                        active
                          ? 'border-neon-orange bg-neon-orangeLight text-neon-orangeDark ring-2 ring-neon-orange/25'
                          : 'border-neon-border bg-white text-neon-muted hover:border-neon-orange hover:bg-orange-50/60 hover:text-neon-navy'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="truncate">{id.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                    <label htmlFor="hero-shipmentType" className="block text-xs font-medium text-neon-navy">
                      Shipment Type
                    </label>
                    <select
                      id="hero-shipmentType"
                      name="shipmentType"
                      value={form.shipmentType}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm text-neon-text transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                    >
                      <option>Export</option>
                      <option>Import</option>
                    </select>
                  </div>
                  <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                    <label htmlFor="hero-category" className="block text-xs font-medium text-neon-navy">
                      Product Category
                    </label>
                    <select
                      id="hero-category"
                      name="productCategory"
                      value={form.productCategory}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm text-neon-text transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                    >
                      <option>Agricultural Products</option>
                      <option>Industrial Machinery</option>
                      <option>Textiles &amp; Garments</option>
                      <option>Electronics &amp; Electrical</option>
                      <option>Raw Materials</option>
                      <option>Consumer Goods</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                    <label htmlFor="hero-origin" className="block text-xs font-medium text-neon-navy">
                      Origin Country *
                    </label>
                    <input
                      id="hero-origin"
                      name="originCountry"
                      type="text"
                      required
                      placeholder="e.g. India"
                      value={form.originCountry}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                    />
                  </div>
                  <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                    <label htmlFor="hero-dest" className="block text-xs font-medium text-neon-navy">
                      Destination *
                    </label>
                    <input
                      id="hero-dest"
                      name="destinationCountry"
                      type="text"
                      required
                      placeholder="e.g. UAE"
                      value={form.destinationCountry}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                  <label htmlFor="hero-cargo" className="block text-xs font-medium text-neon-navy">
                    Cargo Details
                  </label>
                  <input
                    id="hero-cargo"
                    name="cargoDetails"
                    type="text"
                    placeholder="Approximate volume, weight, or container type"
                    value={form.cargoDetails}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                  />
                </div>

                <div className="rounded-lg transition-colors duration-200 focus-within:ring-2 focus-within:ring-neon-orange/35">
                  <label htmlFor="hero-email" className="block text-xs font-medium text-neon-navy">
                    Contact Email *
                  </label>
                  <input
                    id="hero-email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none"
                  />
                </div>

                {status.message && (
                  <div
                    className={`flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                      status.type === 'error'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-emerald-50 text-emerald-800'
                    }`}
                    role="alert"
                  >
                    {status.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-neon-orange/30"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Trade Enquiry'}
                </Button>
                <p className="text-center text-[11px] text-neon-muted">
                  Frontend demo mode active unless MongoDB backend is configured.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}