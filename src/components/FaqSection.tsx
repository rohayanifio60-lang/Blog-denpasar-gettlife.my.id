import { useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { FAQ_ITEMS, GETTLIFE_PLAY_URL } from '../data/blogData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-white border-t border-zinc-200 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-orange-700 mb-2">
              Tanya Jawab
            </p>
            <h2 className="font-editorial text-3xl font-bold tracking-tight text-zinc-900">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Ringkasan informasi seputar tautan unduhan resmi, jangkauan Denpasar Bali, dan
              persiapan sesi pijat panggilan.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 border-y border-zinc-200">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-orange-700 transition-colors"
                  >
                    <span className="text-base font-semibold text-zinc-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-orange-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      className="pb-5 pr-8 text-sm sm:text-base text-zinc-600 leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Conversion Banner */}
        <div className="mt-16 rounded-2xl bg-orange-700 text-white px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-tight text-white">
              Siap Menikmati Layanan Massage Praktis di Denpasar Bali?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-orange-50 leading-relaxed">
              Unduh aplikasi resmi Gett Life melalui Google Play Store untuk melihat menu
              terbaru dan menjadwalkan sesi relaksasi sesuai waktu Anda.
            </p>
          </div>
          <a
            href={GETTLIFE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-orange-800 bg-white hover:bg-orange-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh Gett Life di Play Store</span>
          </a>
        </div>
      </div>
    </section>
  );
}
