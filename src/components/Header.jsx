import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../utils/siteConfig';
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from '@clerk/clerk-react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

const SERVICE_DROPDOWN = [
  { label: 'Sea Freight', href: '#services' },
  { label: 'Air Freight', href: '#services' },
  { label: 'Land Transportation', href: '#services' },
  { label: 'Warehouse & Distribution', href: '#warehousing' },
  { label: 'Customs Clearance', href: '#compliance' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [photoSuccess, setPhotoSuccess] = useState('');

  const { user, isSignedIn } = useUser();

  useEffect(() => {
    const onScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '#home';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = `#${sec.id}`;
      });
      setActiveHash(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prompt a signed-in user once after account creation if they haven't uploaded a custom photo yet
  useEffect(() => {
    if (!isSignedIn || !user) return;
    const promptKey = `neon_photo_prompt_shown_${user.id}`;
    const alreadyShown = sessionStorage.getItem(promptKey);
    if (!user.hasImage && !alreadyShown) {
      sessionStorage.setItem(promptKey, 'true');
      setPhotoModalOpen(true);
    }
  }, [isSignedIn, user]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setPhotoError('');
    setPhotoSuccess('');

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please select a valid image file (JPG, PNG, or WEBP).');
      return;
    }

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setPhotoError('Image size must be 5 MB or smaller.');
      return;
    }

    try {
      setPhotoUploading(true);
      await user.setProfileImage({ file });
      setPhotoSuccess('Profile photo updated.');
      setTimeout(() => {
        setPhotoModalOpen(false);
        setPhotoSuccess('');
      }, 900);
    } catch (err) {
      setPhotoError(err?.errors?.[0]?.message || 'Could not upload photo. Try again.');
    } finally {
      setPhotoUploading(false);
      e.target.value = '';
    }
  };

  const brandLetters = String(SITE_CONFIG.brandName || 'NEON').split('');
  const taglineWords = String(SITE_CONFIG.tagline || 'GLOBAL EXPORT & IMPORT')
    .trim()
    .split(/\s+/);

  return (
    <header
      id="header"
      className="sticky top-0 z-50 border-b border-neon-border bg-white/95 backdrop-blur-md"
    >
      <style>{`
        @keyframes neonLetterWave {
          0%, 100% {
            transform: translateY(0px) scale(1);
            color: #0f172a;
            text-shadow: 0 0 0 rgba(249, 115, 22, 0);
          }
          35% {
            transform: translateY(-4px) scale(1.12);
            color: #f97316;
            text-shadow:
              0 0 10px rgba(249, 115, 22, 0.75),
              0 0 22px rgba(251, 146, 60, 0.55);
          }
          55% {
            transform: translateY(-2px) scale(1.06);
            color: #fff7ed;
            text-shadow:
              0 0 6px #f97316,
              0 0 18px rgba(249, 115, 22, 0.9),
              0 0 30px rgba(253, 186, 116, 0.75);
          }
        }
        @keyframes neonSweepBar {
          0% { transform: translateX(-110%); opacity: 0.2; }
          50% { opacity: 1; }
          100% { transform: translateX(220%); opacity: 0.2; }
        }
        @keyframes taglineWordStep {
          0%, 100% {
            transform: translateY(0px);
            color: #ea580c;
            opacity: 0.78;
          }
          50% {
            transform: translateY(-2px);
            color: #0f172a;
            opacity: 1;
          }
        }
        @keyframes logoBadgePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.35); }
          50% { box-shadow: 0 0 0 6px rgba(249, 115, 22, 0); }
        }
        .neon-letter-wave {
          display: inline-block;
          animation: neonLetterWave 2s ease-in-out infinite;
          will-change: transform, text-shadow, color;
        }
        .neon-sweep-bar {
          animation: neonSweepBar 2.2s ease-in-out infinite;
        }
        .tagline-word-step {
          display: inline-block;
          animation: taglineWordStep 2.4s ease-in-out infinite;
        }
        .logo-badge-pulse {
          animation: logoBadgePulse 2.8s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex items-center gap-2.5 text-neon-navy"
          aria-label="NEON Home"
        >
          <span className="logo-badge-pulse flex h-9 w-9 items-center justify-center rounded-lg bg-neon-orange text-white transition-transform duration-300 group-hover:scale-105">
            <Globe className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span
              className="relative inline-flex items-center text-xl font-extrabold tracking-tight"
              aria-label={SITE_CONFIG.brandName}
            >
              {brandLetters.map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="neon-letter-wave"
                  style={{ animationDelay: `${idx * 0.18}s` }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-full overflow-hidden rounded-full bg-orange-200/70"
              >
                <span className="neon-sweep-bar block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-neon-orange to-transparent" />
              </span>
            </span>
            <span
              className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest"
              aria-label={SITE_CONFIG.tagline}
            >
              {taglineWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="tagline-word-step"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                >
                  {word}
                </span>
              ))}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) =>
            item.label === 'Services' ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                    activeHash === item.href
                      ? 'text-neon-orange'
                      : 'text-neon-text hover:text-neon-orange'
                  }`}
                  aria-expanded={dropdownOpen}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {dropdownOpen && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-neon-border bg-white p-2 shadow-lg">
                    {SERVICE_DROPDOWN.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={handleNavClick}
                        className="block rounded-lg px-3 py-2 text-sm text-neon-text hover:bg-neon-orangeLight hover:text-neon-orangeDark"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                className={`text-sm font-medium transition-colors ${
                  activeHash === item.href
                    ? 'text-neon-orange'
                    : 'text-neon-text hover:text-neon-orange'
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#contact">
            <Button
              variant="primary"
              className="transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg active:scale-95"
            >
              Get a Quote
            </Button>
          </a>

          <SignedOut>
            <SignInButton mode="modal">
              <Button
                variant="primary"
                className="transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg active:scale-95"
              >
                Login
              </Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <button
              type="button"
              onClick={() => {
                setPhotoError('');
                setPhotoSuccess('');
                setPhotoModalOpen(true);
              }}
              className="rounded-lg border border-neon-border px-3 py-1.5 text-xs font-semibold text-neon-navy hover:bg-neon-orangeLight"
            >
              Add Photo
            </button>
            <UserButton
              showName
              appearance={{
                elements: {
                  avatarBox: 'h-9 w-9',
                },
              }}
            />
          </SignedIn>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-neon-navy hover:bg-neon-orangeLight lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-neon-border bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-neon-text hover:bg-neon-orangeLight hover:text-neon-orangeDark"
              >
                {item.label}
              </a>
            ))}

            <a href="#contact" onClick={handleNavClick} className="mt-2">
              <Button variant="primary" className="w-full">
                Get a Quote
              </Button>
            </a>

            <div className="mt-3 flex items-center justify-between border-t border-neon-border pt-3">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="primary" className="w-full">
                    Login
                  </Button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <div className="flex w-full items-center justify-between gap-3">
                  <UserButton showName />
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setPhotoError('');
                      setPhotoSuccess('');
                      setPhotoModalOpen(true);
                    }}
                    className="rounded-lg border border-neon-border px-3 py-2 text-xs font-semibold text-neon-navy hover:bg-neon-orangeLight"
                  >
                    Add Photo
                  </button>
                </div>
              </SignedIn>
            </div>
          </nav>
        </div>
      )}

      {/* Post-Signup / Profile Photo Upload Modal */}
      {photoModalOpen && isSignedIn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-neon-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-neon-navy">Add Profile Photo</h2>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Close photo modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-1.5 text-sm text-slate-600">
              Upload a photo for your NEON account. You can also change it anytime from your avatar menu.
            </p>

            <div className="mt-4 flex flex-col items-center gap-3">
              {user?.imageUrl && (
                <img
                  src={user.imageUrl}
                  alt={user.fullName || 'Profile'}
                  className="h-20 w-20 rounded-full border border-neon-border object-cover"
                />
              )}

              <label className="w-full cursor-pointer rounded-xl border border-dashed border-orange-400 bg-orange-50 px-4 py-3 text-center text-sm font-semibold text-orange-700 hover:bg-orange-100">
                {photoUploading ? 'Uploading photo...' : 'Choose Photo (JPG, PNG, WEBP)'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  disabled={photoUploading}
                  className="hidden"
                />
              </label>

              {photoError && (
                <p className="w-full rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                  {photoError}
                </p>
              )}

              {photoSuccess && (
                <p className="w-full rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                  {photoSuccess}
                </p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Skip for now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}