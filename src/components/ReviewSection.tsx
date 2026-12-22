import { ExternalLink, MapPin } from 'lucide-react';
import {
  ADVANTAGES,
  DENPASAR_AREAS,
  GETTLIFE_PLAY_URL,
  IMAGES,
} from '../data/blogData';
import { SafeImage } from './SafeImage';

export function ReviewSection() {
  return (
    <>
      {/* Main Long-Form Editorial Review */}
      <section id="ulasan" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Main reading column (~65-72ch) */}
            <article className="lg:col-span-8 article-prose">
              <p className="text-xs font-semibold text-orange-700 mb-3">
                Ulasan Lengkap
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-6">
                Mengapa Gett Life Layak Disebut Aplikasi Massage Terbaik di Denpasar Bali
              </h2>

              <p className="drop-cap">
                Denpasar dan kawasan penyangga Bali memiliki ritme aktivitas yang padat, mulai
                dari pekerja harian di pusat pemerintahan Renon, pelaku usaha di Teuku Umar,
                hingga wisatawan yang beristirahat di Sanur dan Seminyak. Ketika tubuh terasa
                lelah, mencari layanan pijat panggilan yang rapi, jelas, dan cepat dipesan lewat
                ponsel sering kali lebih nyaman dibanding menerobos kemacetan menuju outlet spa.
              </p>

              <p>
                Di sinilah{' '}
                <a
                  href={GETTLIFE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-orange-700 underline underline-offset-4 decoration-orange-300 hover:decoration-orange-700 transition-colors"
                >
                  aplikasi Gett Life di Google Play Store
                </a>{' '}
                menonjol sebagai salah satu solusi paling praktis. Aplikasi ini dirancang dengan
                alur pemesanan sederhana: pengguna cukup membuka menu, memilih jenis perawatan
                yang diinginkan, menentukan alamat di Denpasar atau area Bali terdekat, lalu
                mengonfirmasi jadwal tanpa perlu bertukar pesan panjang.
              </p>

              <figure className="my-8">
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[16/10]">
                  <SafeImage
                    src={IMAGES.aromatherapy}
                    alt="Perlengkapan massage aromaterapi Bali dengan batu hangat dan handuk bersih"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-zinc-500">
                  Minyak aromaterapi hangat, batu vulkanik, dan handuk bersih menjadi bagian dari
                  pengalaman relaksasi ala Bali di rumah.
                </figcaption>
              </figure>

              <p>
                Bagi pengguna pertama kali, kemudahan navigasi adalah keunggulan terbesar. Menu
                disajikan ringkas dan ramah layar seluler, sehingga proses pemesanan terasa
                ringan bahkan saat menggunakan koneksi data standar di jalan. Dukungan pemilihan
                durasi serta catatan tambahan untuk terapis membuat setiap sesi dapat
                disesuaikan dengan tingkat kelelahan masing-masing orang.
              </p>

              {/* Editorial Pull Quote using top/bottom hairlines (no thick left border) */}
              <blockquote className="my-9 py-6 border-y border-zinc-200 text-center">
                <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-zinc-900 max-w-xl mx-auto">
                  &ldquo;Kemudahan memesan layanan pijat langsung ke rumah atau kamar hotel
                  membuat waktu istirahat di Bali jauh lebih efektif.&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium text-zinc-500">
                  Catatan Redaksi Gett Life Journal · Edisi Denpasar Bali
                </footer>
              </blockquote>

              <p>
                Kombinasi fokus pada kenyamanan pengguna mobile, alur booking terstruktur, dan
                relevansi tinggi untuk wilayah Denpasar menempatkan Gett Life di jajaran 5
                aplikasi massage terbaik di Denpasar Bali. Anda dapat memasang aplikasi resminya
                langsung melalui{' '}
                <a
                  href={GETTLIFE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-orange-700 underline underline-offset-4 decoration-orange-300 hover:decoration-orange-700 transition-colors"
                >
                  halaman resmi Gett Life (net.gettlife.app)
                </a>
                .
              </p>
            </article>

            {/* Asymmetric Side Margin Column */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="text-sm font-bold text-zinc-900 mb-3">
                  Daftar Isi Artikel
                </h3>
                <ol className="space-y-2 text-sm text-zinc-600">
                  <li>
                    <a
                      href="#ulasan"
                      className="hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-orange-700 tabular-nums">
                        01.
                      </span>
                      <span>Ulasan Lengkap Gett Life</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#keunggulan"
                      className="hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-orange-700 tabular-nums">
                        02.
                      </span>
                      <span>Keunggulan Utama Layanan</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#top-5"
                      className="hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-orange-700 tabular-nums">
                        03.
                      </span>
                      <span>Top 5 Aplikasi Massage Bali</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cara-booking"
                      className="hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-orange-700 tabular-nums">
                        04.
                      </span>
                      <span>Cara Booking &amp; Estimasi</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#artikel"
                      className="hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-orange-700 tabular-nums">
                        05.
                      </span>
                      <span>Artikel &amp; FAQ</span>
                    </a>
                  </li>
                </ol>
              </div>

              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-6">
                <div className="flex items-center gap-2 text-orange-800 text-xs font-semibold mb-2">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Area Cakupan Denpasar &amp; Bali</span>
                </div>
                <dl className="divide-y divide-orange-200/70 text-xs">
                  {DENPASAR_AREAS.map((area) => (
                    <div key={area.name} className="py-2.5">
                      <dt className="font-semibold text-zinc-900">{area.name}</dt>
                      <dd className="mt-0.5 text-zinc-600 leading-relaxed">{area.zones}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={GETTLIFE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors"
                >
                  <span>Cek Layanan di Aplikasi</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="keunggulan" className="bg-white border-t border-zinc-200 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-orange-700 mb-2">
              Keunggulan Utama
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              Empat Alasan Gett Life Nyaman Digunakan Sehari-hari
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Dirancang untuk menghemat waktu pemesanan tanpa mengorbankan kenyamanan istirahat
              Anda di rumah maupun saat berkunjung ke Bali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {ADVANTAGES.map((item) => (
              <div key={item.number} className="pt-6 border-t border-zinc-200">
                <span className="text-sm font-bold text-orange-700 tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-2 text-xl font-bold text-zinc-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-700 leading-relaxed">
                  {item.summary}
                </p>
                <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
