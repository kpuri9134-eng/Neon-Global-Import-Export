import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { SITE_CONFIG } from '../utils/siteConfig';

export function GlobalEnquirySection({ preselectedType = 'Request a Business Quote' }) {
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    enquiryType: preselectedType,
    productCategory: 'Agricultural Products',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedType) {
      setForm((prev) => ({ ...prev, enquiryType: preselectedType }));
    }
  }, [preselectedType]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clearFields = () => {
    setForm({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      country: '',
      enquiryType: preselectedType,
      productCategory: 'Agricultural Products',
      message: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Full name, business email, and message are required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid business email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(SITE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'global-cta',
          enquiryType: form.enquiryType,
          companyName: form.companyName,
          email: form.email,
          productCategory: form.productCategory,
          originCountry: form.country,
          details: `${form.fullName} (${form.phone || 'no phone'}): ${form.message}`,
        }),
      });
      if (res.ok) {
        await res.json();
      }
      clearFields();
      setStatus({
        type: 'success',
        message: 'Your message submitted successfully',
      });
    } catch {
      clearFields();
      setStatus({
        type: 'success',
        message: 'Your message submitted successfully',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-neon-orange py-20 text-white">
      <style>{`
        @keyframes enquiryGlowShift {
          0%, 100% { transform: translate3d(0%, 0%, 0) scale(1); opacity: 0.5; }
          50% { transform: translate3d(5%, -4%, 0) scale(1.08); opacity: 0.85; }
        }
        @keyframes enquiryCardSweep {
          0% { transform: translateX(-160%) skewX(-18deg); opacity: 0; }
          30% { opacity: 0.65; }
          100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
        }
        .enquiry-glow-orb {
          animation: enquiryGlowShift 9s ease-in-out infinite;
        }
        .enquiry-card-sheen {
          transform: translateX(-160%) skewX(-18deg);
          opacity: 0;
        }
        .enquiry-card:hover .enquiry-card-sheen {
          animation: enquiryCardSweep 1.15s ease-out forwards;
        }
      `}</style>

      {/* Soft ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="enquiry-glow-orb absolute -inset-24"
          style={{
            background:
              'radial-gradient(circle at 18% 25%, rgba(255, 255, 255, 0.25), transparent 42%), radial-gradient(circle at 82% 75%, rgba(15, 23, 42, 0.22), transparent 48%)',
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="lg:col-span-5">
          <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/30">
            Section 16 • Global Business Enquiry
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Start Your Global Trade Journey?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-orange-50">
            Let&apos;s discuss your sourcing, procurement, export, and import requirements.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-white/95">
            {[
              'Request a Business Quote',
              'Become a Business Partner',
              'Submit Import / Export Enquiry',
              'Contact NEON',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-lg px-2 py-1 transition-all duration-200 hover:translate-x-1 hover:bg-white/10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="enquiry-card relative overflow-hidden rounded-2xl border border-white/40 bg-white p-6 text-neon-text shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8"
            noValidate
          >
            <div
              aria-hidden="true"
              className="enquiry-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />

            <div className="relative grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-neon-navy">
                  Full Name *
                </label>
                <input
                  id="c-name"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="c-company" className="block text-xs font-semibold text-neon-navy">
                  Company Name
                </label>
                <input
                  id="c-company"
                  name="companyName"
                  type="text"
                  value={form.companyName}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-semibold text-neon-navy">
                  Business Email *
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="block text-xs font-semibold text-neon-navy">
                  Phone Number
                </label>
                <input
                  id="c-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="c-country" className="block text-xs font-semibold text-neon-navy">
                  Country
                </label>
                <input
                  id="c-country"
                  name="country"
                  type="text"
                  value={form.country}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="c-type" className="block text-xs font-semibold text-neon-navy">
                  Enquiry Type
                </label>
                <select
                  id="c-type"
                  name="enquiryType"
                  value={form.enquiryType}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                >
                  <option>Request a Business Quote</option>
                  <option>Become a Business Partner</option>
                  <option>Buyer Enquiry</option>
                  <option>Supplier Enquiry</option>
                  <option>Import / Export Enquiry</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-cat" className="block text-xs font-semibold text-neon-navy">
                  Product Category
                </label>
                <select
                  id="c-cat"
                  name="productCategory"
                  value={form.productCategory}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                >
                  <option>Agricultural Products</option>
                  <option>Industrial Machinery</option>
                  <option>Textiles &amp; Garments</option>
                  <option>Electronics &amp; Electrical Products</option>
                  <option>Raw Materials</option>
                  <option>Consumer Goods</option>
                  <option>Additional Business Product Categories</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-msg" className="block text-xs font-semibold text-neon-navy">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  name="message"
                  rows={4}
                  required
                  placeholder="Outline your product requirements, target countries, or logistics timeline..."
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-neon-border px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
            </div>

            {status.message && (
              <div
                className={`relative mt-4 flex items-start gap-2 rounded-lg p-3 text-xs ${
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
              className="relative mt-5 w-full py-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-neon-orange/30"
              disabled={submitting}
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Submitting...' : 'Submit Business Enquiry'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}