import { useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';

const ACTION_FOCUS_OPTIONS = [
  'Bawa tumbler dan tas kain setiap bepergian',
  'Pilah sampah organik dan anorganik di rumah',
  'Olah sisa dapur menjadi kompos atau eco-enzyme',
  'Manfaatkan minimal 2 barang bekas setiap bulan',
];

interface PledgeRecord {
  name: string;
  email: string;
  city: string;
  focus: string;
  pledgeCode: string;
  dateLabel: string;
}

export function PledgeSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [focus, setFocus] = useState(ACTION_FOCUS_OPTIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedPledge, setSubmittedPledge] = useState<PledgeRecord | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid (contoh: nama@email.com).';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Masukkan kota atau kabupaten domisili Anda.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const numericCode = 14801 + Math.floor(Math.random() * 900);
    const today = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    setSubmittedPledge({
      name: name.trim(),
      email: email.trim(),
      city: city.trim(),
      focus,
      pledgeCode: `LK-2026-${numericCode}`,
      dateLabel: today,
    });
    setCopied(false);
  };

  const handleCopyPledge = async () => {
    if (!submittedPledge) return;
    const text = `Saya, ${submittedPledge.name} dari ${submittedPledge.city}, bergabung dalam Kampanye 30 Hari Hidup Minim Sampah LestariKita (${submittedPledge.pledgeCode}) dengan fokus aksi: "${submittedPledge.focus}".`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedPledge(null);
    setErrors({});
    setCopied(false);
  };

  return (
    <section id="komitmen" className="bg-[#F8FAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#4A594F]">
              Aksi Bersama <span aria-hidden="true">·</span> Tantangan 30 Hari
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#131B16] sm:text-4xl">
              Mulai Komitmen Hidup Minim Sampah Hari Ini
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A594F]">
              Tidak perlu sempurna sejak hari pertama. Pilih satu fokus kebiasaan realistis selama 30 hari ke depan, catat komitmen Anda, dan jadilah bagian dari gerakan pengurangan limbah rumah tangga di kota Anda.
            </p>

            <div className="mt-8 space-y-3 border-t border-[#D4DDD5] pt-6 text-sm text-[#4A594F]">
              <p>
                <strong className="font-semibold text-[#131B16]">01. Fokus Satu Aksi:</strong>{' '}
                Konsistensi satu perubahan kecil jauh lebih efektif daripada mencoba semuanya sekaligus.
              </p>
              <p>
                <strong className="font-semibold text-[#131B16]">02. Bagikan ke Keluarga:</strong>{' '}
                Libatkan anggota rumah agar pemilahan wadah dan pemanfaatan barang bekas berjalan bersama.
              </p>
              <p>
                <strong className="font-semibold text-[#131B16]">03. Evaluasi Pekan ke-4:</strong>{' '}
                Bandingkan volume kantong sampah mingguan Anda sebelum dan sesudah tantangan 30 hari.
              </p>
            </div>
          </div>

          {/* Right Form or Digital Pledge Card */}
          <div className="lg:col-span-7">
            {submittedPledge ? (
              <div className="rounded-xl border border-[#1B4D3E] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EBE5] pb-4">
                  <p className="text-xs font-medium text-[#1B4D3E]">
                    Kartu Komitmen Digital Tercatat
                  </p>
                  <span className="font-mono text-xs text-[#4A594F] tabular-nums">
                    {submittedPledge.pledgeCode}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#131B16]">
                  Terima kasih, {submittedPledge.name}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A594F]">
                  Komitmen 30 hari Anda dari <strong className="font-medium text-[#131B16]">{submittedPledge.city}</strong> telah dicatat pada {submittedPledge.dateLabel}.
                </p>

                <div className="mt-6 rounded-lg border border-[#D4DDD5] bg-[#F8FAF8] p-5">
                  <p className="text-xs text-[#4A594F]">Fokus Aksi 30 Hari</p>
                  <p className="mt-1.5 font-serif text-lg font-medium text-[#131B16]">
                    “{submittedPledge.focus}”
                  </p>
                  <p className="mt-3 text-xs text-[#4A594F]">
                    Konfirmasi dicatat untuk: {submittedPledge.email}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyPledge}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1B4D3E] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Teks Komitmen Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Salin Teks Komitmen
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#D4DDD5] bg-white px-5 py-2 text-sm font-medium text-[#131B16] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EEF2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    Ubah Data Komitmen
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#D4DDD5] bg-white p-6 sm:p-8"
              >
                <h3 className="font-serif text-xl font-semibold text-[#131B16]">
                  Formulir Komitmen Peserta
                </h3>
                <p className="mt-1 text-sm text-[#4A594F]">
                  Isi data singkat di bawah untuk membuat kartu komitmen 30 hari Anda.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pledge-name" className="block text-sm font-medium text-[#131B16]">
                      Nama Lengkap
                    </label>
                    <input
                      id="pledge-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Raka Pratama"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#C6D1C8] bg-white px-3.5 py-2 text-sm text-[#131B16] placeholder:text-[#7E8E83] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pledge-city" className="block text-sm font-medium text-[#131B16]">
                      Kota / Kabupaten
                    </label>
                    <input
                      id="pledge-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Contoh: Bandung"
                      aria-invalid={Boolean(errors.city)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#C6D1C8] bg-white px-3.5 py-2 text-sm text-[#131B16] placeholder:text-[#7E8E83] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="pledge-email" className="block text-sm font-medium text-[#131B16]">
                    Alamat Email
                  </label>
                  <input
                    id="pledge-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 block min-h-[44px] w-full rounded-md border border-[#C6D1C8] bg-white px-3.5 py-2 text-sm text-[#131B16] placeholder:text-[#7E8E83] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <fieldset className="mt-6">
                  <legend className="text-sm font-medium text-[#131B16]">
                    Pilih Fokus Aksi Utama (30 Hari)
                  </legend>
                  <div className="mt-3 space-y-2.5">
                    {ACTION_FOCUS_OPTIONS.map((option) => {
                      const selected = focus === option;
                      return (
                        <label
                          key={option}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${
                            selected
                              ? 'border-[#1B4D3E] bg-[#E6F0EC]/60 text-[#131B16] font-medium'
                              : 'border-[#D4DDD5] bg-white text-[#4A594F] hover:border-[#9AB0A2]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="focus-action"
                            value={option}
                            checked={selected}
                            onChange={() => setFocus(option)}
                            className="h-4 w-4 accent-[#1B4D3E]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1B4D3E] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    Catat Komitmen Saya
                  </button>
                  <p className="text-xs text-[#4A594F]">
                    Data hanya ditampilkan pada kartu komitmen di perangkat Anda.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
