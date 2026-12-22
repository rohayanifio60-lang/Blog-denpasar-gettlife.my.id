import type { BlogArticle, MassageAppEntry, ServiceOption } from '../data/blogData';

export type AppCategoryFilter = 'semua' | 'panggilan' | 'marketplace' | 'spa';
export type ArticleCategoryFilter = 'Semua' | 'Panduan' | 'Tips' | 'Area Bali';

/**
 * Filter danh sách aplikasi massage Top 5 di Denpasar Bali berdasarkan kategori.
 */
export function filterTopApps(
  apps: MassageAppEntry[],
  category: AppCategoryFilter
): MassageAppEntry[] {
  if (category === 'semua') {
    return apps;
  }
  return apps.filter((app) => app.category === category);
}

/**
 * Filter artikel blog berdasarkan kategori dan kata kunci pencarian.
 */
export function filterArticles(
  articles: BlogArticle[],
  category: ArticleCategoryFilter,
  query: string
): BlogArticle[] {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCategory = category === 'Semua' || article.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

/**
 * Hitung persentase progres membaca dokumen secara aman (0 - 100).
 */
export function calculateReadingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScrollable = scrollHeight - clientHeight;
  if (maxScrollable <= 0) return 0;
  const raw = (scrollTop / maxScrollable) * 100;
  return Math.min(100, Math.max(0, Math.round(raw)));
}

/**
 * Hitung estimasi biaya referensi untuk durasi dan jumlah orang.
 */
export function estimateSessionPrice(
  service: ServiceOption,
  durationMinutes: 60 | 90 | 120,
  guests: 1 | 2
): number {
  const durationFactor = durationMinutes === 60 ? 1 : durationMinutes === 90 ? 1.4 : 1.75;
  const singlePrice = Math.round((service.baseRate60 * durationFactor) / 5000) * 5000;
  return singlePrice * guests;
}

/**
 * Format angka ke mata uang Rupiah Indonesia tanpa desimal.
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
