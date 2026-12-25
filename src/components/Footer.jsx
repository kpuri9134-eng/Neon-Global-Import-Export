import React, { useState } from 'react';
import { Globe, ArrowUp, X } from 'lucide-react';
import { SITE_CONFIG, NAV_ITEMS } from '../utils/siteConfig';

const POLICIES = {
  Privacy: 'Privacy Policy placeholder: Replace with your organization’s approved data protection and privacy notice before production launch.',
  Terms: 'Terms & Conditions placeholder: Replace with your organization’s legal terms governing international trade enquiries and website usage.',
  Cookies: 'Cookie Policy placeholder: Replace with details of any analytics or essential cookies used on the deployed site.',
};

export function Footer() {
  const [policyKey, setPolicyKey] = useState(null);

  return (
    <footer className="bg-neon-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-orange text-white">
                <Globe className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">{SITE_CONFIG.brandName}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              International export, import, sourcing, procurement, and integrated logistics coordination.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-neon-orange transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {['Sea Freight', 'Air Freight', 'Land Transportation', 'Warehouse & Distribution', 'Customs Clearance'].map((s) => (
                <li key={s}>
                  <a href="#services" className="hover:text-neon-orange transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact Placeholders</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>Email: {SITE_CONFIG.contactEmail}</li>
              <li>Phone: {SITE_CONFIG.contactPhone}</li>
              <li>Office: {SITE_CONFIG.officeAddress}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => setPolicyKey('Privacy')} className="hover:text-neon-orange">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setPolicyKey('Terms')} className="hover:text-neon-orange">
              Terms &amp; Conditions
            </button>
            <button type="button" onClick={() => setPolicyKey('Cookies')} className="hover:text-neon-orange">
              Cookie Policy
            </button>
            <a
              href="#home"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-white hover:bg-neon-orange"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Top
            </a>
          </div>
        </div>
      </div>

      {policyKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 text-neon-text shadow-xl">
            <button
              type="button"
              onClick={() => setPolicyKey(null)}
              className="absolute right-4 top-4 text-neon-muted hover:text-neon-navy"
              aria-label="Close policy dialog"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-neon-navy">{policyKey} Policy</h3>
            <p className="mt-3 text-sm leading-relaxed text-neon-muted">{POLICIES[policyKey]}</p>
          </div>
        </div>
      )}
    </footer>
  );
}
