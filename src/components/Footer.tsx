export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#D4DDD5] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#kampanye"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#kampanye');
              }}
              className="font-serif text-xl font-semibold tracking-tight text-[#131B16]"
            >
              LestariKita
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#4A594F]">
              Inisiatif edukasi publik untuk mendorong gaya hidup minim sampah, prinsip 5R, serta pemanfaatan kembali barang bekas di lingkungan rumah tangga Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-sm">
            <div>
              <p className="font-semibold text-[#131B16]">Navigasi</p>
              <ul className="mt-3 space-y-2 text-[#4A594F]">
                <li>
                  <a
                    href="#kampanye"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#kampanye');
                    }}
                    className="transition-colors hover:text-[#131B16]"
                  >
                    Kampanye
                  </a>
                </li>
                <li>
                  <a
                    href="#edukasi"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#edukasi');
                    }}
                    className="transition-colors hover:text-[#131B16]"
                  >
                    Edukasi 5R
                  </a>
                </li>
                <li>
                  <a
                    href="#barang-bekas"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#barang-bekas');
                    }}
                    className="transition-colors hover:text-[#131B16]"
                  >
                    Barang Bekas
                  </a>
                </li>
                <li>
                  <a
                    href="#kalkulator"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#kalkulator');
                    }}
                    className="transition-colors hover:text-[#131B16]"
                  >
                    Kalkulator Dampak
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-[#131B16]">Sumber Rujukan</p>
              <ul className="mt-3 space-y-2 text-[#4A594F]">
                <li>Sistem Informasi Pengelolaan Sampah Nasional (SIPSN)</li>
                <li>Panduan Praktis Prinsip 5R &amp; Kompos Domestik</li>
                <li>Gerakan Pemanfaatan Barang Bekas Rumah Tangga</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5EBE5] pt-6 text-xs text-[#4A594F] sm:flex-row sm:items-center">
          <p>© 2026 LestariKita. Kampanye Hidup Minim Sampah &amp; Keberlanjutan.</p>
          <p>Dibangun dengan React dan Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
