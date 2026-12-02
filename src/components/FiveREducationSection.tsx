import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { FIVE_R_PILLARS, type FiveRPillar } from '../data/campaignData';

export function FiveREducationSection() {
  const [activePillarId, setActivePillarId] = useState<FiveRPillar['id']>('refuse');
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({
    'r1-2': true,
    'r3-1': true,
  });

  const activePillar =
    FIVE_R_PILLARS.find((pillar) => pillar.id === activePillarId) ?? FIVE_R_PILLARS[0];

  const allHabits = FIVE_R_PILLARS.flatMap((p) => p.habits);
  const completedCount = allHabits.filter((h) => checkedHabits[h.id]).length;
  const totalMonthlySaved = allHabits.reduce(
    (sum, h) => (checkedHabits[h.id] ? sum + h.savedKgPerMonth : sum),
    0
  );

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetHabits = () => {
    setCheckedHabits({});
  };

  return (
    <section id="edukasi" className="border-b border-[#D4DDD5] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Section Header + Live Readiness Summary */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4A594F]">
              Edukasi Keberlanjutan <span aria-hidden="true">·</span> Kerangka Hidup Minim Sampah
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#131B16] sm:text-4xl">
              Pahami Hierarki 5R Sebelum Membeli atau Membuang
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A594F]">
              Keberlanjutan tidak dimulai dari tempat sampah daur ulang, melainkan dari urutan keputusan harian yang mencegah limbah tercipta. Pilih setiap pilar untuk melihat penggantian kebiasaan dan tandai langkah yang sudah Anda terapkan.
            </p>
          </div>

          <div className="flex items-center gap-6 border-t border-[#D4DDD5] pt-4 lg:border-t-0 lg:pt-0">
            <div>
              <p className="text-xs text-[#4A594F]">Kebiasaan diterapkan</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#131B16] tabular-nums">
                {completedCount} / {allHabits.length}
              </p>
            </div>
            <div className="h-9 w-px bg-[#D4DDD5]" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#4A594F]">Estimasi cegah sampah</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#1B4D3E] tabular-nums">
                {totalMonthlySaved.toFixed(1).replace('.', ',')} kg/bln
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Segmented Pillar Control */}
        <div
          role="tablist"
          aria-label="Lima pilar keberlanjutan 5R"
          className="mt-10 flex items-center gap-1.5 overflow-x-auto rounded-lg bg-[#EEF2EE] p-1.5"
        >
          {FIVE_R_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActivePillarId(pillar.id)}
                className={`min-h-[40px] flex-1 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                  isActive
                    ? 'bg-white text-[#131B16] shadow-xs'
                    : 'text-[#4A594F] hover:text-[#131B16]'
                }`}
              >
                <span className="mr-1.5 font-mono text-xs text-[#1B4D3E] tabular-nums">
                  {pillar.number}.
                </span>
                {pillar.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Content */}
        <div
          role="tabpanel"
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Pillar Explanation & Swap Comparison */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#D4DDD5] pb-5">
              <h3 className="font-serif text-2xl font-semibold text-[#131B16]">
                {activePillar.title}
              </h3>
              <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums">
                Potensi reduksi: {activePillar.monthlyPotentialKg}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#131B16]">
              {activePillar.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A594F]">
              {activePillar.whyItMatters}
            </p>

            {/* Practical Swap Table */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold text-[#131B16]">
                Perbandingan Kebiasaan Harian
              </h4>
              <div className="mt-4 overflow-x-auto rounded-lg border border-[#D4DDD5]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#D4DDD5] bg-[#F8FAF8] text-xs font-semibold text-[#4A594F]">
                    <tr>
                      <th className="px-4 py-3">Kebiasaan Lama</th>
                      <th className="px-4 py-3">Pilihan Minim Sampah</th>
                      <th className="px-4 py-3 text-right">Dampak Terukur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EBE5] bg-white">
                    {activePillar.swaps.map((swap) => (
                      <tr key={swap.from} className="align-top">
                        <td className="px-4 py-3.5 text-[#4A594F]">{swap.from}</td>
                        <td className="px-4 py-3.5 font-medium text-[#131B16]">{swap.to}</td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs text-[#1B4D3E] tabular-nums">
                          {swap.impact}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: Interactive Action Checklist */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#D4DDD5] bg-[#F8FAF8] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-serif text-lg font-semibold text-[#131B16]">
                  Daftar Cek Aksi Anda
                </h4>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetHabits}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4A594F] whitespace-nowrap shrink-0 transition-colors hover:text-[#131B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <p className="mt-2 text-sm text-[#4A594F]">
                Tandai praktik {activePillar.shortLabel.toLowerCase()} yang sudah rutin Anda lakukan di rumah untuk menghitung potensi pengurangan limbah bulanan.
              </p>

              <ul className="mt-6 space-y-3">
                {activePillar.habits.map((habit) => {
                  const isChecked = Boolean(checkedHabits[habit.id]);
                  return (
                    <li key={habit.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleHabit(habit.id)}
                        className={`flex w-full items-start gap-3.5 rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                          isChecked
                            ? 'border-[#1B4D3E] bg-[#E6F0EC]/65'
                            : 'border-[#D4DDD5] bg-white hover:border-[#9AB0A2]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? 'border-[#1B4D3E] bg-[#1B4D3E] text-white'
                              : 'border-[#9AB0A2] bg-white'
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-medium leading-snug text-[#131B16]">
                            {habit.text}
                          </span>
                          <span className="mt-1.5 block font-mono text-xs text-[#4A594F] tabular-nums">
                            Estimasi: −{habit.savedKgPerMonth.toFixed(1).replace('.', ',')} kg/bulan
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Progress summary bar */}
              <div className="mt-6 border-t border-[#D4DDD5] pt-5">
                <div className="flex items-center justify-between text-xs text-[#4A594F]">
                  <span>Kemajuan total 5R</span>
                  <span className="font-mono font-medium text-[#131B16] tabular-nums">
                    {Math.round((completedCount / allHabits.length) * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE5DE]">
                  <div
                    className="h-full rounded-full bg-[#1B4D3E] transition-all duration-200"
                    style={{ width: `${(completedCount / allHabits.length) * 100}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4A594F]">
                  Jika konsisten selama 12 bulan, kebiasaan terpilih Anda setara dengan mencegah{' '}
                  <strong className="font-mono font-medium text-[#131B16] tabular-nums">
                    {(totalMonthlySaved * 12).toFixed(1).replace('.', ',')} kg
                  </strong>{' '}
                  sampah rumah tangga masuk ke TPA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
