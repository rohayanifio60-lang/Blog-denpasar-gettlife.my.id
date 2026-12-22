import { useState } from 'react';
import { ExternalLink, Check } from 'lucide-react';
import { TOP_5_APPS } from '../data/blogData';
import { filterTopApps, type AppCategoryFilter } from '../utils/blogUtils';

const FILTER_TABS: { id: AppCategoryFilter; label: string }[] = [
  { id: 'semua', label: 'Semua (5)' },
  { id: 'panggilan', label: 'Panggilan' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'spa', label: 'Spa Lokasi' },
];

export function TopFiveComparison() {
  const [activeCategory, setActiveCategory] = useState<AppCategoryFilter>('semua');
  const filteredApps = filterTopApps(TOP_5_APPS, activeCategory);

  return (
    <section id="top-5" className="bg-zinc-50 border-y border-zinc-200 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-orange-700 mb-2">
              Perbandingan Pilihan
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              5 Aplikasi Massage Terbaik di Denpasar Bali
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Berikut jajaran platform pemesanan pijat dan relaksasi yang paling relevan bagi
              warga lokal maupun wisatawan di Denpasar dan sekitarnya.
            </p>
          </div>

          {/* Interactive segmented filter buttons — single row on desktop */}
          <div
            role="group"
            aria-label="Filter kategori aplikasi massage"
            className="flex flex-nowrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start overflow-x-auto max-w-full shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-orange-700 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {filteredApps.map((app) => (
            <article
              key={app.rank}
              className={`rounded-xl border p-6 sm:p-7 transition-colors ${
                app.featured
                  ? 'bg-white border-orange-300 shadow-xs'
                  : 'bg-white border-zinc-200'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Rank & Title */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-2">
                    <span className="font-bold text-orange-700 tabular-nums">
                      0{app.rank}.
                    </span>
                    <span>{app.categoryLabel}</span>
                    {app.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-orange-700">
                          Pilihan Utama Denpasar
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                    {app.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                    {app.subtitle}
                  </p>
                  <p className="mt-3 text-sm font-medium text-zinc-800">
                    {app.highlight}
                  </p>
                </div>

                {/* Specs & Pros */}
                <div className="lg:col-span-5 space-y-3">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="text-zinc-500">Cakupan Area</dt>
                      <dd className="mt-0.5 font-medium text-zinc-800">{app.coverage}</dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">Model Booking</dt>
                      <dd className="mt-0.5 font-medium text-zinc-800">{app.bookingModel}</dd>
                    </div>
                  </dl>

                  <ul className="pt-2 border-t border-zinc-100 space-y-1.5">
                    {app.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2 text-sm text-zinc-600">
                        <Check
                          className="w-4 h-4 text-orange-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action / Best For */}
                <div className="lg:col-span-2 flex flex-col lg:items-end justify-start gap-2">
                  {app.officialUrl ? (
                    <a
                      href={app.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full lg:w-auto px-4 py-2.5 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Buka Play Store</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="text-xs lg:text-right">
                      <p className="text-zinc-500">Ideal untuk</p>
                      <p className="mt-0.5 font-medium text-zinc-700 leading-relaxed">
                        {app.bestFor}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          Catatan editorial: Urutan dan ringkasan di atas disusun sebagai panduan perbandingan umum
          pengguna layanan pijat di Denpasar dan Bali per Desember 2026.
        </p>
      </div>
    </section>
  );
}
