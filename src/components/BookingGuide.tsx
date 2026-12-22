import { useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import {
  BOOKING_STEPS,
  GETTLIFE_PLAY_URL,
  IMAGES,
  SERVICE_OPTIONS,
} from '../data/blogData';
import { estimateSessionPrice, formatRupiah } from '../utils/blogUtils';
import { SafeImage } from './SafeImage';

const DURATIONS: (60 | 90 | 120)[] = [60, 90, 120];
const GUEST_COUNTS: (1 | 2)[] = [1, 2];

export function BookingGuide() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICE_OPTIONS[0].id);
  const [duration, setDuration] = useState<60 | 90 | 120>(90);
  const [guests, setGuests] = useState<1 | 2>(1);

  const activeStep = BOOKING_STEPS[activeStepIndex];
  const selectedService =
    SERVICE_OPTIONS.find((item) => item.id === selectedServiceId) ?? SERVICE_OPTIONS[0];
  const estimatedPrice = estimateSessionPrice(selectedService, duration, guests);

  return (
    <section id="cara-booking" className="bg-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-orange-700 mb-2">
            Panduan Praktis
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            Cara Booking Layanan Massage di Gett Life
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Ikuti lima langkah singkat berikut untuk memesan terapis ke alamat Anda di Denpasar
            atau wilayah Bali lainnya langsung dari aplikasi.
          </p>
        </div>

        {/* Interactive Step Switcher */}
        <div
          role="tablist"
          aria-label="Langkah booking Gett Life"
          className="flex flex-wrap gap-2 mb-8 border-b border-zinc-200 pb-4"
        >
          {BOOKING_STEPS.map((item, idx) => {
            const isSelected = idx === activeStepIndex;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                id={`booking-tab-${item.step}`}
                aria-selected={isSelected}
                aria-controls={`booking-panel-${item.step}`}
                onClick={() => setActiveStepIndex(idx)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-orange-700 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80'
                }`}
              >
                0{item.step}. {idx === 0 ? 'Unduh' : idx === 1 ? 'Lokasi' : idx === 2 ? 'Layanan' : idx === 3 ? 'Jadwal' : 'Konfirmasi'}
              </button>
            );
          })}
        </div>

        {/* Active Step Content + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div
            role="tabpanel"
            id={`booking-panel-${activeStep.step}`}
            aria-labelledby={`booking-tab-${activeStep.step}`}
            className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-3">
                <span className="font-bold text-orange-700 tabular-nums">
                  Langkah 0{activeStep.step} dari 05
                </span>
                <span aria-hidden="true">·</span>
                <span>Estimasi {activeStep.duration}</span>
              </div>

              <h3 className="text-2xl font-bold text-zinc-900">
                {activeStep.title}
              </h3>

              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                {activeStep.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeStep.checklist.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-800">
                    <Check
                      className="w-4 h-4 text-orange-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 pt-5 border-t border-zinc-200 text-sm text-zinc-600">
                <span className="font-semibold text-zinc-900">Tips: </span>
                {activeStep.tips}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  disabled={activeStepIndex === 0}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(BOOKING_STEPS.length - 1, i + 1))
                  }
                  disabled={activeStepIndex === BOOKING_STEPS.length - 1}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  Berikutnya
                </button>
              </div>

              <a
                href={GETTLIFE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:text-orange-800 hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Buka Gett Life di Google Play</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="lg:col-span-5 flex flex-col">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[4/3] lg:aspect-auto lg:flex-1">
              <SafeImage
                src={IMAGES.mobileBooking}
                alt="Pengguna di Bali sedang memesan layanan pijat panggilan dengan mudah melalui smartphone"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-zinc-500">
              Pemesanan praktis langsung dari ruang keluarga tanpa menunggu antrean di tempat spa.
            </figcaption>
          </figure>
        </div>

        {/* Interactive Reference Price Estimator */}
        <div className="mt-12 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-orange-700 mb-1.5">
                Simulasi Anggaran
              </p>
              <h3 className="text-xl font-bold text-zinc-900">
                Estimasi Biaya Referensi Sesi
              </h3>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                Gunakan kalkulator singkat ini untuk memperkirakan anggaran pijat panggilan di
                Denpasar sebelum membuka tarif resmi di aplikasi.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="service-select"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
                >
                  Pilih jenis terapi
                </label>
                <select
                  id="service-select"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm text-zinc-900 bg-zinc-50 border border-zinc-300 rounded-lg focus:border-orange-600"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-zinc-500">{selectedService.description}</p>
              </div>

              <div>
                <span className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Durasi sesi
                </span>
                <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                  {DURATIONS.map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDuration(mins)}
                      aria-pressed={duration === mins}
                      className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors tabular-nums ${
                        duration === mins
                          ? 'bg-white text-orange-700 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {mins} mnt
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Jumlah orang
                </span>
                <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                  {GUEST_COUNTS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setGuests(count)}
                      aria-pressed={guests === count}
                      className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors tabular-nums ${
                        guests === count
                          ? 'bg-white text-orange-700 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {count} Orang
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 lg:text-right pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-zinc-200 lg:pl-8">
              <p className="text-xs font-medium text-zinc-500">Perkiraan Referensi</p>
              <p
                data-testid="estimated-price"
                className="mt-1 text-2xl sm:text-3xl font-bold text-zinc-900 tabular-nums"
              >
                {formatRupiah(estimatedPrice)}
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 leading-snug">
                Kisaran umum Denpasar; harga resmi mengikuti aplikasi Gett Life.
              </p>
              <a
                href={GETTLIFE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full lg:w-auto px-4 py-2.5 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Cek Tarif Resmi</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
