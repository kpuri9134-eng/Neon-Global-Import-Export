import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const CATEGORIES = [
  {
    name: 'Agricultural Products',
    group: 'Agri & Raw',
    desc: 'Grains, spices, pulses, and farm-sourced commodities coordinated for bulk international trade.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7CSK7MTCNTMsRux_AyOv5ULdPZlOoPrIvlif9lJCWDpVG9GybSPdsi9g&s=10',
  }, 
  {
    name: 'Industrial Machinery',
    group: 'Industrial',
    desc: 'Manufacturing equipment, mechanical components, and industrial tooling sourcing coordination.',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Textiles & Garments',
    group: 'Consumer',
    desc: 'Fabrics, apparel, and home textile sourcing tailored to buyer specifications and volume.',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Electronics & Electrical Products',
    group: 'Industrial',
    desc: 'Electrical hardware, lighting components, and commercial electronics trade coordination.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Raw Materials',
    group: 'Agri & Raw',
    desc: 'Industrial inputs, minerals, polymers, and packaging raw materials for manufacturing.',
    img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Consumer Goods',
    group: 'Consumer',
    desc: 'Packaged everyday goods, household utilities, and retail-ready commercial items.',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Additional Business Categories',
    group: 'Other',
    desc: 'Custom sourcing enquiries across specialized B2B and commercial product verticals.',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  },
];

const FILTERS = ['All', 'Agri & Raw', 'Industrial', 'Consumer', 'Other'];

export function ProductsSection() {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? CATEGORIES : CATEGORIES.filter((c) => c.group === filter);

  return (
    <section id="products" className="bg-neon-orangeLight/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Section 04 • Product Scope"
          title="Explore Our Global Product Portfolio"
          description="Product categories represent sourcing and trade coordination verticals available on enquiry."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === f
                  ? 'bg-neon-orange text-white'
                  : 'border border-neon-border bg-white text-neon-navy hover:border-neon-orange'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat) => (
            <article
              key={cat.name}
              className="group overflow-hidden rounded-2xl border border-neon-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={cat.img}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-neon-navy">{cat.name}</h3>
                <p className="mt-2 text-sm text-neon-muted">{cat.desc}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-neon-orange hover:text-neon-orangeDark"
                >
                  Explore Products <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
