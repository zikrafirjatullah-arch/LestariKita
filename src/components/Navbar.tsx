import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Kampanye', href: '#kampanye' },
  { label: 'Edukasi 5R', href: '#edukasi' },
  { label: 'Barang Bekas', href: '#barang-bekas' },
  { label: 'Kalkulator', href: '#kalkulator' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4DDD5] bg-[#F8FAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#kampanye"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#kampanye');
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#131B16] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
        >
          LestariKita
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A594F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(link.href);
              }}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#131B16] hover:underline hover:underline-offset-8 hover:decoration-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#komitmen"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#komitmen');
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1B4D3E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
          >
            Ikut Komitmen
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D4DDD5] text-[#131B16] transition-colors duration-150 hover:bg-[#EEF2EE] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#D4DDD5] bg-[#F8FAF8] px-5 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.href);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#131B16] transition-colors hover:bg-[#EEF2EE]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#komitmen"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#komitmen');
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1B4D3E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#13382D]"
            >
              Ikut Komitmen
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
