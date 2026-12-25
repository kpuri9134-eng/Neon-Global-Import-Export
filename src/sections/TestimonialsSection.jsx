import React, { useState, useRef } from 'react';
import { MessageSquareQuote, Upload, X, Send, CheckCircle2, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export function TestimonialsSection() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({
    name: '',
    company: '',
    role: '',
    comment: '',
  });
  const [imagePreview, setImagePreview] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const [headingSpot, setHeadingSpot] = useState({ x: 50, y: 50, active: false });
  const [noticeSpot, setNoticeSpot] = useState({ x: 50, y: 50, active: false });
  const [cardSpots, setCardSpots] = useState({});

  const fileInputRef = useRef(null);
  const headingRef = useRef(null);
  const noticeRef = useRef(null);

  const updateSpot = (el, setter) => (e) => {
    const rect = el.current?.getBoundingClientRect();
    if (!rect) return;
    setter({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleCardMove = (id) => (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCardSpots((prev) => ({ ...prev, [id]: { x, y, active: true } }));
  };

  const handleCardLeave = (id) => () => {
    setCardSpots((prev) => ({ ...prev, [id]: { x: 50, y: 50, active: false } }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatus({ type: 'error', message: 'Please upload a valid image file (PNG, JPG, WEBP).' });
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setStatus({ type: 'error', message: 'Image size must be 3 MB or less.' });
      return;
    }
    setStatus({ type: '', message: '' });
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.name.trim() || !form.comment.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name and feedback message.' });
      return;
    }

    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: form.name.trim(),
      company: form.company.trim(),
      role: form.role.trim(),
      comment: form.comment.trim(),
      image: imagePreview,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    setFeedbacks((prev) => [newItem, ...prev]);
    setForm({ name: '', company: '', role: '', comment: '' });
    clearImage();
    setStatus({ type: 'success', message: 'Feedback submitted and added beside the notice box.' });
  };

  return (
    <section id="testimonials" className="relative overflow-hidden py-20">
      <style>{`
        @keyframes feedbackBgShift {
          0%, 100% { transform: translate3d(0%, 0%, 0) scale(1); }
          50% { transform: translate3d(4%, -3%, 0) scale(1.06); }
        }
        @keyframes feedbackBgSweep {
          0% { transform: translateX(-130%) skewX(-18deg); opacity: 0.15; }
          50% { opacity: 0.7; }
          100% { transform: translateX(230%) skewX(-18deg); opacity: 0.15; }
        }
        @keyframes feedbackSheen {
          0% { transform: translateX(-160%) skewX(-18deg); opacity: 0; }
          30% { opacity: 0.7; }
          100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
        }
        .feedback-bg-orb {
          animation: feedbackBgShift 10s ease-in-out infinite;
        }
        .feedback-bg-sweep {
          animation: feedbackBgSweep 7s ease-in-out infinite;
        }
        .feedback-box {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .feedback-box:hover {
          transform: translateY(-4px);
          border-color: rgba(249, 115, 22, 0.7);
          box-shadow: 0 20px 38px -18px rgba(249, 115, 22, 0.35);
        }
        .feedback-sheen {
          transform: translateX(-160%) skewX(-18deg);
          opacity: 0;
        }
        .feedback-box:hover .feedback-sheen {
          animation: feedbackSheen 1.15s ease-out forwards;
        }
      `}</style>

      {/* Shiny color background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #fff7ed 0%, #ffedd5 38%, #fef3c7 68%, #e0f2fe 100%)',
        }}
      >
        <div
          className="feedback-bg-orb absolute -inset-24"
          style={{
            background:
              'radial-gradient(circle at 16% 24%, rgba(249, 115, 22, 0.32), transparent 44%), radial-gradient(circle at 84% 72%, rgba(251, 191, 36, 0.34), transparent 46%), radial-gradient(circle at 55% 15%, rgba(56, 189, 248, 0.22), transparent 40%)',
          }}
        />
        <div
          className="feedback-bg-sweep absolute inset-y-0 left-0 w-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.72) 50%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Pointer-reactive Section Heading */}
        <div
          ref={headingRef}
          onPointerMove={updateSpot(headingRef, setHeadingSpot)}
          onPointerLeave={() => setHeadingSpot((s) => ({ ...s, active: false }))}
          className="feedback-box relative overflow-hidden rounded-2xl border border-neon-orange/30 bg-white/85 px-6 py-5 backdrop-blur-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: headingSpot.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${headingSpot.x}% ${headingSpot.y}%, rgba(249, 115, 22, 0.18), transparent 70%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="feedback-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
          />
          <div className="relative">
            <SectionHeading
              eyebrow="Section 15 • Verified Feedback"
              title="Trusted by Businesses Worldwide"
              description="NEON publishes only genuine, verified client testimonials and partner feedback."
            />
          </div>
        </div>

        {/* Notice box beside submitted feedback cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div
            ref={noticeRef}
            onPointerMove={updateSpot(noticeRef, setNoticeSpot)}
            onPointerLeave={() => setNoticeSpot((s) => ({ ...s, active: false }))}
            className="feedback-box relative overflow-hidden rounded-2xl border border-dashed border-neon-orange/55 bg-white/85 p-8 text-center backdrop-blur-sm lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: noticeSpot.active ? 1 : 0,
                background: `radial-gradient(260px circle at ${noticeSpot.x}% ${noticeSpot.y}%, rgba(249, 115, 22, 0.22), transparent 70%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="feedback-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
            />
            <div className="relative">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neon-orange text-white shadow-md shadow-neon-orange/30">
                <MessageSquareQuote className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neon-navy">
                Verified Customer Feedback Will Be Published Here
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-neon-muted">
                To maintain strict corporate transparency, we do not display fabricated client names,
                logos, ratings, or reviews. Genuine feedback from trade partners will appear in this
                section as engagements are completed and approved for publication.
              </p>
            </div>
          </div>

          {/* Submitted feedback list beside the box */}
          <div className="space-y-4 lg:col-span-7">
            {feedbacks.length === 0 ? (
              <div className="feedback-box flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-neon-orange/30 bg-white/85 p-8 text-center backdrop-blur-sm">
                <ImageIcon className="mb-3 h-8 w-8 text-neon-orange/80" />
                <p className="text-sm font-semibold text-neon-navy">
                  No submitted feedback cards yet
                </p>
                <p className="mt-1 max-w-md text-xs text-neon-muted">
                  Use the form below and attach an optional photo. Once submitted, your feedback card
                  appears right here beside the notice box.
                </p>
              </div>
            ) : (
              feedbacks.map((item) => {
                const spot = cardSpots[item.id] || { x: 50, y: 50, active: false };
                return (
                  <article
                    key={item.id}
                    onPointerMove={handleCardMove(item.id)}
                    onPointerLeave={handleCardLeave(item.id)}
                    className="feedback-box relative overflow-hidden rounded-2xl border border-neon-orange/30 bg-white/90 p-5 shadow-sm backdrop-blur-sm"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: spot.active ? 1 : 0,
                        background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(249, 115, 22, 0.16), transparent 70%)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="feedback-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
                    />
                    <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={`${item.name} feedback attachment`}
                          className="h-24 w-full shrink-0 rounded-xl border border-neon-border object-cover sm:w-28"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-bold text-neon-navy">{item.name}</h4>
                            {(item.role || item.company) && (
                              <p className="text-xs text-neon-muted">
                                {[item.role, item.company].filter(Boolean).join(' • ')}
                              </p>
                            )}
                          </div>
                          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-medium text-neon-orangeDark">
                            {item.createdAt}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-neon-text">
                          &ldquo;{item.comment}&rdquo;
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>

        {/* Feedback Submission Form with Image Upload */}
        <form
          onSubmit={handleSubmit}
          onPointerMove={handleCardMove('form')}
          onPointerLeave={handleCardLeave('form')}
          className="feedback-box relative mt-8 overflow-hidden rounded-2xl border border-neon-orange/30 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8"
          noValidate
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: cardSpots.form?.active ? 1 : 0,
              background: `radial-gradient(320px circle at ${cardSpots.form?.x ?? 50}% ${cardSpots.form?.y ?? 50}%, rgba(249, 115, 22, 0.14), transparent 70%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="feedback-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
          />

          <div className="relative">
            <h3 className="text-lg font-bold text-neon-navy">Share Your Feedback</h3>
            <p className="mt-1 text-xs text-neon-muted">
              Submit your review and optionally upload a shipment, facility, or partner photo.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="fb-name" className="block text-xs font-semibold text-neon-navy">
                  Your Name *
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Rohan Deshmukh"
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="fb-company" className="block text-xs font-semibold text-neon-navy">
                  Company Name
                </label>
                <input
                  id="fb-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                  placeholder="e.g. Deccan Agro Exports"
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>
              <div>
                <label htmlFor="fb-role" className="block text-xs font-semibold text-neon-navy">
                  Role / Designation
                </label>
                <input
                  id="fb-role"
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  placeholder="e.g. Procurement Lead"
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="fb-comment" className="block text-xs font-semibold text-neon-navy">
                  Feedback Message *
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  value={form.comment}
                  onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))}
                  placeholder="Share your experience with coordination, documentation, or delivery..."
                  className="mt-1 w-full rounded-lg border border-neon-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-neon-orange/60 focus:border-neon-orange focus:outline-none focus:ring-2 focus:ring-neon-orange/25"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-neon-navy">
                  Upload Image (Optional)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="fb-image"
                  />
                  <label
                    htmlFor="fb-image"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-neon-orange/60 bg-orange-50/70 px-4 py-2 text-xs font-semibold text-neon-orangeDark transition-colors hover:bg-neon-orangeLight"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Choose Image</span>
                  </label>

                  {imagePreview && (
                    <div className="flex items-center gap-2 rounded-lg border border-neon-border bg-neon-offwhite p-1.5 pr-2.5">
                      <img
                        src={imagePreview}
                        alt="Selected preview"
                        className="h-11 w-14 rounded object-cover"
                      />
                      <span className="text-xs text-neon-navy">Ready to post</span>
                      <button
                        type="button"
                        onClick={clearImage}
                        className="rounded p-1 text-neon-muted hover:bg-white hover:text-red-600"
                        aria-label="Remove uploaded image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {status.message && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs ${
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

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neon-orange px-5 py-3 text-sm font-semibold text-white shadow-md shadow-neon-orange/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-neon-orangeDark hover:shadow-lg sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>Submit Feedback</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}