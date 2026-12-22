import { useState } from 'react';
import { Check, Share2, ExternalLink } from 'lucide-react';
import { BLOG_CANONICAL_URL, GETTLIFE_PLAY_URL } from '../data/blogData';

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : BLOG_CANONICAL_URL;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800">
          <div className="md:col-span-5">
            <a
              href="#beranda"
              className="font-editorial text-xl font-bold text-white hover:text-orange-400 transition-colors"
            >
              Gett Life Journal
            </a>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
              Blog ulasan independen, tips relaksasi, dan panduan cara booking aplikasi massage
              terbaik di Denpasar Bali. Disiapkan untuk subdomain gettlife.my.id.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white mb-3">Navigasi</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#ulasan" className="hover:text-white transition-colors">
                  Ulasan Lengkap
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">
                  Keunggulan
                </a>
              </li>
              <li>
                <a href="#top-5" className="hover:text-white transition-colors">
                  Top 5 Aplikasi Bali
                </a>
              </li>
              <li>
                <a href="#cara-booking" className="hover:text-white transition-colors">
                  Cara Booking
                </a>
              </li>
              <li>
                <a href="#artikel" className="hover:text-white transition-colors">
                  Artikel Wellness
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold text-white">Tautan Resmi &amp; Berbagi</h3>
            <div>
              <a
                href={GETTLIFE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors"
              >
                <span>Gett Life di Google Play Store</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-100 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
                    <span>Tautan Disalin</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin Tautan Blog</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© 2026 Gett Life Journal · Subdomain blog.gettlife.my.id</p>
          <p>Denpasar, Bali · Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
