import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, Layers, X } from 'lucide-react';
import {
  UPCYCLING_GUIDES,
  type UpcyclingCategory,
  type UpcyclingGuide,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: UpcyclingCategory[] = [
  'Semua',
  'Kaca & Dapur',
  'Tekstil',
  'Kayu & Kertas',
  'Organik',
];

function JelantahEditorialDiagram() {
  return (
    <div className="flex h-full min-h-[210px] flex-col justify-between bg-[#EEF2EE] p-6">
      <div className="flex items-center justify-between text-xs font-mono text-[#4A594F]">
        <span>Formula Saponifikasi Sederhana</span>
        <span className="tabular-nums">500 ml : 68 g</span>
      </div>
      <svg
        viewBox="0 0 360 120"
        className="my-4 h-24 w-full text-[#1B4D3E]"
        aria-hidden="true"
      >
        <rect x="8" y="20" width="92" height="80" rx="8" fill="#FFFFFF" stroke="#B7C7BC" strokeWidth="1.2" />
        <circle cx="54" cy="52" r="14" fill="#E6F0EC" stroke="#1B4D3E" strokeWidth="1.5" />
        <path d="M54 43 C58 49 60 53 60 56 A6 6 0 0 1 48 56 C48 53 50 49 54 43 Z" fill="#1B4D3E" />
        <text x="54" y="84" textAnchor="middle" fill="#131B16" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Jelantah Saring
        </text>

        <path d="M108 60 L126 60" stroke="#1B4D3E" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="134" y="20" width="92" height="80" rx="8" fill="#FFFFFF" stroke="#B7C7BC" strokeWidth="1.2" />
        <path d="M168 62 L180 38 L192 62 Z" fill="#E6F0EC" stroke="#1B4D3E" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="173" y1="54" x2="187" y2="54" stroke="#1B4D3E" strokeWidth="1.5" />
        <text x="180" y="84" textAnchor="middle" fill="#131B16" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Aduk Trace 20m
        </text>

        <path d="M234 60 L252 60" stroke="#1B4D3E" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="260" y="20" width="92" height="80" rx="8" fill="#1B4D3E" />
        <rect x="284" y="42" width="44" height="24" rx="4" fill="#E6F0EC" />
        <text x="306" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Sabun Cuci Padat
        </text>
      </svg>
      <p className="text-xs text-[#4A594F]">
        Mencegah minyak bekas menyumbat saluran air dan mencemari ekosistem sungai.
      </p>
    </div>
  );
}

export function UpcyclingSection() {
  const [selectedCategory, setSelectedCategory] = useState<UpcyclingCategory>('Semua');
  const [activeGuide, setActiveGuide] = useState<UpcyclingGuide | null>(null);

  const filteredGuides =
    selectedCategory === 'Semua'
      ? UPCYCLING_GUIDES
      : UPCYCLING_GUIDES.filter((guide) => guide.category === selectedCategory);

  useEffect(() => {
    if (!activeGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGuide(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGuide]);

  return (
    <section id="barang-bekas" className="border-b border-[#D4DDD5] bg-[#F8FAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Header & Category Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4A594F]">
              Pemanfaatan Barang Bekas <span aria-hidden="true">·</span> Panduan Upcycling Praktis
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#131B16] sm:text-4xl">
              Beri Kehidupan Kedua pada Barang yang Sudah Ada di Rumah
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A594F]">
              Barang bekas yang masih kokoh tidak perlu berakhir menjadi limbah. Pilih panduan di bawah untuk melihat daftar bahan sederhana dan langkah pengerjaan yang bisa langsung dipraktikkan.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori pemanfaatan barang bekas"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EEF2EE] p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                    isSelected
                      ? 'bg-white text-[#131B16] shadow-xs'
                      : 'text-[#4A594F] hover:text-[#131B16]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGuides.map((guide, index) => {
            const isMarquee = selectedCategory === 'Semua' && index === 0;
            return (
              <article
                key={guide.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#D4DDD5] bg-white transition-colors duration-150 hover:border-[#1B4D3E] ${
                  isMarquee ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={`overflow-hidden border-b border-[#E5EBE5] ${isMarquee ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  {guide.image ? (
                    <ResilientImage
                      src={guide.image}
                      alt={guide.imageAlt ?? guide.title}
                      fallbackTitle={guide.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <JelantahEditorialDiagram />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#4A594F]">
                      <span>{guide.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{guide.difficulty}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="font-mono tabular-nums">{guide.duration}</span>
                    </p>

                    <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#131B16]">
                      {guide.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A594F]">
                      {guide.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E5EBE5] pt-4">
                    <span className="font-mono text-xs font-medium text-[#1B4D3E] tabular-nums">
                      {guide.wastePrevented}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveGuide(guide)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#131B16] whitespace-nowrap shrink-0 transition-colors hover:text-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                    >
                      Lihat Panduan
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Step-by-step Tutorial Modal */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#D4DDD5] bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5EBE5] pb-5">
              <div>
                <p className="text-xs text-[#4A594F]">
                  {activeGuide.category} <span aria-hidden="true">·</span> {activeGuide.difficulty}{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono tabular-nums">{activeGuide.wastePrevented}</span>
                </p>
                <h3
                  id="guide-modal-title"
                  className="mt-2 font-serif text-2xl font-semibold text-[#131B16]"
                >
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Tutup panduan"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#D4DDD5] text-[#131B16] transition-colors hover:bg-[#EEF2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeGuide.image && (
              <div className="mt-6 overflow-hidden rounded-lg border border-[#E5EBE5]">
                <ResilientImage
                  src={activeGuide.image}
                  alt={activeGuide.imageAlt ?? activeGuide.title}
                  fallbackTitle={activeGuide.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-6 text-xs text-[#4A594F]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#1B4D3E]" aria-hidden="true" />
                Estimasi waktu: <strong className="font-medium text-[#131B16]">{activeGuide.duration}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#1B4D3E]" aria-hidden="true" />
                Jumlah tahapan: <strong className="font-mono font-medium text-[#131B16] tabular-nums">{activeGuide.steps.length} langkah</strong>
              </span>
            </div>

            <div className="mt-7">
              <h4 className="text-sm font-semibold text-[#131B16]">Alat dan Bahan</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#4A594F]">
                {activeGuide.materials.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B4D3E]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#E5EBE5] pt-6">
              <h4 className="text-sm font-semibold text-[#131B16]">Langkah Pengerjaan</h4>
              <ol className="mt-4 space-y-5">
                {activeGuide.steps.map((step, idx) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#131B16]">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A594F]">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-7 rounded-lg border border-[#D4DDD5] bg-[#F8FAF8] p-4">
              <p className="text-xs font-semibold text-[#1B4D3E]">Catatan Praktis</p>
              <p className="mt-1 text-sm leading-relaxed text-[#4A594F]">{activeGuide.tip}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1B4D3E] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
