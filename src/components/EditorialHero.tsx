import { ArrowRight, Download } from 'lucide-react';
import { GETTLIFE_PLAY_URL, IMAGES } from '../data/blogData';
import { SafeImage } from './SafeImage';

export function EditorialHero() {
  return (
    <section id="beranda" className="bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500 mb-4">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span className="text-orange-700 font-semibold">Ulasan Utama</span>
                <span aria-hidden="true">·</span>
                <span>Denpasar, Bali</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <time dateTime="2026-12-22">22 Des 2026</time>
                <span aria-hidden="true">·</span>
                <span>6 menit baca</span>
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.15rem,4.1vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-zinc-900">
              Aplikasi Massage Terbaik Denpasar Bali: Gett Life
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-zinc-600 max-w-xl">
              Ulasan lengkap tentang keunggulan, posisi Gett Life di jajaran 5 aplikasi massage
              terbaik di Denpasar Bali, serta panduan praktis cara booking layanan langsung ke
              rumah, kos, vila, atau hotel Anda.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center items-start gap-2.5 sm:gap-5">
              <a
                href={GETTLIFE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download di Google Play</span>
              </a>

              <a
                href="#cara-booking"
                className="inline-flex items-center gap-1.5 py-2 sm:py-3 text-sm font-semibold text-zinc-800 hover:text-orange-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lihat cara booking</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[16/10] lg:aspect-auto lg:flex-1">
              <SafeImage
                src={IMAGES.hero}
                alt="Suasana layanan Balinese massage panggilan di ruang tamu vila modern Denpasar Bali"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-zinc-500">
              Ilustrasi sesi relaksasi home massage di hunian modern area Denpasar, Bali.
            </figcaption>
          </figure>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <dl className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <dt className="text-xs font-medium text-zinc-500">Peringkat Pilihan</dt>
            <dd className="mt-1 text-xl sm:text-2xl font-bold text-zinc-900 tabular-nums">
              Top 5 Bali
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-500">Fokus Layanan</dt>
            <dd className="mt-1 text-xl sm:text-2xl font-bold text-zinc-900">
              Denpasar &amp; Sekitar
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-500">Alur Pemesanan</dt>
            <dd className="mt-1 text-xl sm:text-2xl font-bold text-zinc-900 tabular-nums">
              5 Langkah
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-500">Platform Resmi</dt>
            <dd className="mt-1 text-xl sm:text-2xl font-bold text-orange-700">
              <a
                href={GETTLIFE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                Google Play
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
