import { useEffect, useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { GETTLIFE_PLAY_URL } from '../data/blogData';
import { calculateReadingProgress } from '../utils/blogUtils';

const NAV_LINKS = [
  { href: '#ulasan', label: 'Ulasan' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#top-5', label: 'Top 5 Bali' },
  { href: '#cara-booking', label: 'Cara Booking' },
  { href: '#artikel', label: 'Artikel' },
] as const;

export function SiteHeader() {
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const value = calculateReadingProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setProgress(value);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#beranda"
          className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-zinc-900 hover:text-orange-700 transition-colors whitespace-nowrap shrink-0"
        >
          Gett Life Journal
        </a>

        {/* Zone 2: 5 single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-orange-700 hover:underline underline-offset-4 decoration-orange-500 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={GETTLIFE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Unduh Aplikasi</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-zinc-100 overflow-hidden"
      >
        <div
          className="h-full bg-orange-600 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-zinc-200 bg-white px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-zinc-800 hover:text-orange-700 border-b border-zinc-100 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={GETTLIFE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors"
          >
            <span>Unduh Gett Life di Google Play</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
