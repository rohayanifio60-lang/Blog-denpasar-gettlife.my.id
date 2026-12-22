import { useEffect, useState } from 'react';
import { Search, X, ExternalLink } from 'lucide-react';
import {
  BLOG_ARTICLES,
  GETTLIFE_PLAY_URL,
  type BlogArticle,
} from '../data/blogData';
import { filterArticles, type ArticleCategoryFilter } from '../utils/blogUtils';
import { SafeImage } from './SafeImage';

const ARTICLE_TABS: ArticleCategoryFilter[] = ['Semua', 'Panduan', 'Tips', 'Area Bali'];

export function ArticlesSection() {
  const [category, setCategory] = useState<ArticleCategoryFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [openArticle, setOpenArticle] = useState<BlogArticle | null>(null);

  const visibleArticles = filterArticles(BLOG_ARTICLES, category, searchQuery);

  useEffect(() => {
    if (!openArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openArticle]);

  return (
    <section id="artikel" className="bg-zinc-50 border-t border-zinc-200 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-orange-700 mb-2">
              Arsip Blog Wellness
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              Artikel &amp; Tips Massage Bali Lainnya
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search input */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="article-search" className="sr-only">
                Cari artikel massage
              </label>
              <input
                id="article-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari artikel..."
                className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-lg placeholder:text-zinc-400 focus:border-orange-600"
              />
            </div>

            {/* Category segmented buttons */}
            <div
              role="group"
              aria-label="Filter topik artikel"
              className="flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto"
            >
              {ARTICLE_TABS.map((tab) => {
                const isActive = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCategory(tab)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-orange-700 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-zinc-900">
              Artikel tidak ditemukan
            </p>
            <p className="mt-1.5 text-sm text-zinc-600">
              Coba gunakan kata kunci lain atau tampilkan semua kategori artikel.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-orange-300 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-zinc-100">
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2.5">
                    <span className="font-semibold text-orange-700">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-zinc-100">
                    <button
                      type="button"
                      onClick={() => setOpenArticle(article)}
                      aria-label={`Baca artikel: ${article.title}`}
                      className="text-xs font-semibold text-orange-700 hover:text-orange-800 hover:underline underline-offset-4 transition-colors"
                    >
                      Baca selengkapnya
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Reader Modal */}
      {openArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xs"
          onClick={() => setOpenArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-zinc-200">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-semibold text-orange-700">{openArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{openArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{openArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label="Tutup artikel"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="article-modal-title"
                className="font-editorial text-2xl sm:text-3xl font-bold text-zinc-900 leading-tight"
              >
                {openArticle.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200 aspect-[16/10] bg-zinc-100">
                <SafeImage
                  src={openArticle.image}
                  alt={openArticle.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 article-prose">
                {openArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setOpenArticle(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors"
                >
                  Kembali ke Blog
                </button>
                <a
                  href={GETTLIFE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors"
                >
                  <span>Unduh Gett Life</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
