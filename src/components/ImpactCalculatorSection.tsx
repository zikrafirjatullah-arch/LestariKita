import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { COMMUNITY_STORIES } from '../data/campaignData';

interface CalculatorInputs {
  bottlesPerWeek: number;
  bagsPerWeek: number;
  compostKgPerWeek: number;
  upcycledItemsPerMonth: number;
}

const DEFAULT_INPUTS: CalculatorInputs = {
  bottlesPerWeek: 5,
  bagsPerWeek: 8,
  compostKgPerWeek: 3,
  upcycledItemsPerMonth: 2,
};

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ImpactCalculatorSection() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);

  // Realistic annual impact estimates:
  // - 1 PET bottle ~ 0.025 kg, ~0.082 kg CO2e, ~Rp 4.500 saved when refilling tumbler
  // - 1 HDPE plastic bag ~ 0.008 kg, ~0.033 kg CO2e, ~Rp 500 saved
  // - 1 kg food scrap composted ~ 1.0 kg diverted, ~1.9 kg CO2e methane avoided, ~Rp 3.500 fertilizer value
  // - 1 upcycled household item/month ~ 0.45 kg diverted, ~1.4 kg CO2e avoided, ~Rp 35.000 replacement saved
  const annualWasteKg =
    inputs.bottlesPerWeek * 52 * 0.025 +
    inputs.bagsPerWeek * 52 * 0.008 +
    inputs.compostKgPerWeek * 52 * 1.0 +
    inputs.upcycledItemsPerMonth * 12 * 0.45;

  const annualCo2Kg =
    inputs.bottlesPerWeek * 52 * 0.082 +
    inputs.bagsPerWeek * 52 * 0.033 +
    inputs.compostKgPerWeek * 52 * 1.9 +
    inputs.upcycledItemsPerMonth * 12 * 1.4;

  const annualSavingsRp =
    inputs.bottlesPerWeek * 52 * 4500 +
    inputs.bagsPerWeek * 52 * 500 +
    inputs.compostKgPerWeek * 52 * 3500 +
    inputs.upcycledItemsPerMonth * 12 * 35000;

  const updateField = <K extends keyof CalculatorInputs>(key: K, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section id="kalkulator" className="border-b border-[#D4DDD5] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#4A594F]">
            Simulasi Dampak Rumah Tangga <span aria-hidden="true">·</span> Data Tahunan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#131B16] sm:text-4xl">
            Hitung Sampah yang Bisa Anda Cegah dalam Satu Tahun
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A594F]">
            Geser empat kebiasaan di bawah ini sesuai rutinitas rumah tangga Anda untuk melihat estimasi volume sampah, emisi gas rumah kaca, dan pengeluaran yang berhasil ditekan setiap tahun.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Controls */}
          <div className="rounded-xl border border-[#D4DDD5] bg-[#F8FAF8] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-[#D4DDD5] pb-4">
              <h3 className="font-serif text-xl font-semibold text-[#131B16]">
                Kebiasaan Mingguan &amp; Bulanan
              </h3>
              <button
                type="button"
                onClick={() => setInputs(DEFAULT_INPUTS)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4A594F] whitespace-nowrap shrink-0 transition-colors hover:text-[#131B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Atur Ulang
              </button>
            </div>

            <div className="mt-6 space-y-7">
              {/* Slider 1 */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="slider-bottles" className="text-sm font-medium text-[#131B16]">
                    Botol minum plastik yang diganti tumbler
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums whitespace-nowrap">
                    {inputs.bottlesPerWeek} botol / minggu
                  </span>
                </div>
                <input
                  id="slider-bottles"
                  type="range"
                  min={0}
                  max={21}
                  step={1}
                  value={inputs.bottlesPerWeek}
                  onChange={(e) => updateField('bottlesPerWeek', Number(e.target.value))}
                  className="eco-slider mt-3 w-full"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="slider-bags" className="text-sm font-medium text-[#131B16]">
                    Kantong plastik kresek yang ditolak saat belanja
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums whitespace-nowrap">
                    {inputs.bagsPerWeek} kantong / minggu
                  </span>
                </div>
                <input
                  id="slider-bags"
                  type="range"
                  min={0}
                  max={25}
                  step={1}
                  value={inputs.bagsPerWeek}
                  onChange={(e) => updateField('bagsPerWeek', Number(e.target.value))}
                  className="eco-slider mt-3 w-full"
                />
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="slider-compost" className="text-sm font-medium text-[#131B16]">
                    Sisa dapur organik yang diolah jadi kompos / eco-enzyme
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums whitespace-nowrap">
                    {inputs.compostKgPerWeek.toFixed(1).replace('.', ',')} kg / minggu
                  </span>
                </div>
                <input
                  id="slider-compost"
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={inputs.compostKgPerWeek}
                  onChange={(e) => updateField('compostKgPerWeek', Number(e.target.value))}
                  className="eco-slider mt-3 w-full"
                />
              </div>

              {/* Slider 4 */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="slider-upcycle" className="text-sm font-medium text-[#131B16]">
                    Barang bekas yang diperbaiki atau dimanfaatkan ulang
                  </label>
                  <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums whitespace-nowrap">
                    {inputs.upcycledItemsPerMonth} barang / bulan
                  </span>
                </div>
                <input
                  id="slider-upcycle"
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={inputs.upcycledItemsPerMonth}
                  onChange={(e) => updateField('upcycledItemsPerMonth', Number(e.target.value))}
                  className="eco-slider mt-3 w-full"
                />
              </div>
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-[#1B4D3E] bg-[#1B4D3E] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#CFE0D8]">
                Estimasi Dampak Tahunan Anda
              </p>

              <div className="mt-6 space-y-6">
                <div className="border-b border-white/15 pb-5">
                  <p className="text-xs text-[#CFE0D8]">Sampah dicegah masuk TPA</p>
                  <p className="mt-1 font-mono text-4xl font-medium tracking-tight tabular-nums">
                    {annualWasteKg.toFixed(1).replace('.', ',')}{' '}
                    <span className="text-lg font-normal text-[#CFE0D8]">kg / tahun</span>
                  </p>
                </div>

                <div className="border-b border-white/15 pb-5">
                  <p className="text-xs text-[#CFE0D8]">Pengurangan emisi karbon setara</p>
                  <p className="mt-1 font-mono text-3xl font-medium tracking-tight tabular-nums">
                    {annualCo2Kg.toFixed(1).replace('.', ',')}{' '}
                    <span className="text-base font-normal text-[#CFE0D8]">kg CO₂e / tahun</span>
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#CFE0D8]">Estimasi penghematan biaya rumah tangga</p>
                  <p className="mt-1 font-mono text-3xl font-medium tracking-tight tabular-nums">
                    {formatRupiah(annualSavingsRp)}
                    <span className="ml-1.5 text-base font-normal text-[#CFE0D8]">/ tahun</span>
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-relaxed text-[#CFE0D8]">
              Perhitungan berdasarkan faktor rata-rata berat kemasan domestik dan konversi emisi metana sampah organik di TPA terbuka Indonesia.
            </p>
          </div>
        </div>

        {/* Adjacent Claim-to-Proof Community Stories */}
        <div className="mt-16 border-t border-[#D4DDD5] pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4A594F]">
              Bukti Lapangan <span aria-hidden="true">·</span> Pengalaman Warga &amp; Komunitas
            </p>
            <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#131B16] sm:text-3xl">
              Perubahan Nyata dari Lingkungan Sekitar
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMMUNITY_STORIES.map((story) => (
              <figure
                key={story.id}
                className="flex flex-col justify-between rounded-xl border border-[#D4DDD5] bg-[#F8FAF8] p-6 sm:p-7"
              >
                <div>
                  <p className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums">
                    {story.metric}
                  </p>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A594F]">
                    <p>{story.before}</p>
                    <p>{story.change}</p>
                    <p className="font-medium text-[#131B16]">{story.outcome}</p>
                  </div>
                </div>

                <figcaption className="mt-6 border-t border-[#D4DDD5] pt-4">
                  <p className="text-sm font-semibold text-[#131B16]">{story.name}</p>
                  <p className="mt-0.5 text-xs text-[#4A594F]">
                    {story.role} <span aria-hidden="true">·</span> {story.city}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
