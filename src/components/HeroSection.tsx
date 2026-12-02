import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE, IMPACT_METRICS } from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="kampanye" className="border-b border-[#D4DDD5] bg-[#F8FAF8]">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 lg:pt-16 lg:pb-20">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-xs font-medium text-[#4A594F]">
                Kampanye Hidup Minim Sampah <span aria-hidden="true">·</span> Edukasi Keberlanjutan Indonesia <span aria-hidden="true">·</span> 2026
              </p>

              <h1
                className="mt-5 font-serif font-semibold tracking-tight text-[#131B16] leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Kurangi Sampah dari Rumah, Ubah Barang Bekas Jadi Bernilai.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A594F] sm:text-[17px]">
                Perubahan lingkungan dimulai dari keputusan kecil di dapur, ruang kerja, dan keranjang belanja harian. Pelajari langkah praktis prinsip 5R serta panduan pemanfaatan barang bekas agar lebih sedikit limbah berakhir di tempat pembuangan akhir.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => scrollToSection('#komitmen')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1B4D3E] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                Mulai Komitmen 30 Hari
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#edukasi')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#131B16] whitespace-nowrap shrink-0 underline underline-offset-8 decoration-[#9AB0A2] transition-colors duration-150 hover:text-[#1B4D3E] hover:decoration-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
              >
                Pelajari Panduan 5R
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Dominant Focal Visual Carrier */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-xl border border-[#D4DDD5] bg-[#EEF2EE]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Meja dapur rumah tangga minim sampah di Indonesia dengan toples kaca penyimpanan bahan kering, keranjang bambu berisi sayuran segar, kain pembungkus makanan, dan wadah kompos keramik"
                fallbackTitle="Dapur Rumah Tangga Minim Sampah"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
              <div className="bg-gradient-to-t from-black/75 via-black/30 to-transparent absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-white/85">
                  Praktik Harian <span aria-hidden="true">·</span> Wadah Kaca Isi Ulang &amp; Kompos Dapur
                </p>
                <p className="mt-1 text-sm leading-snug text-white">
                  Satu rumah tangga yang beralih ke wadah guna ulang dan kompos mampu menahan rata-rata 180 kg sampah per tahun.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-14 border-t border-[#D4DDD5] pt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="font-mono text-2xl font-medium tracking-tight text-[#1B4D3E] tabular-nums sm:text-[26px]">
                  {metric.value}
                </span>
                <span className="mt-2 text-sm font-semibold text-[#131B16]">
                  {metric.label}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A594F]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
