import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOG_ARTICLES, SERVICE_OPTIONS, TOP_5_APPS } from '../data/blogData';
import {
  calculateReadingProgress,
  estimateSessionPrice,
  filterArticles,
  filterTopApps,
  formatRupiah,
} from './blogUtils';

test('filterTopApps returns all 5 apps for semua and filters correctly by category', () => {
  assert.equal(filterTopApps(TOP_5_APPS, 'semua').length, 5);
  const panggilan = filterTopApps(TOP_5_APPS, 'panggilan');
  assert.equal(panggilan.length, 2);
  assert.equal(panggilan[0].name, 'Gett Life');
  assert.equal(filterTopApps(TOP_5_APPS, 'spa').length, 1);
  assert.equal(filterTopApps(TOP_5_APPS, 'marketplace').length, 2);
});

test('filterArticles supports category filter and case-insensitive search', () => {
  assert.equal(filterArticles(BLOG_ARTICLES, 'Semua', '').length, 3);
  assert.equal(filterArticles(BLOG_ARTICLES, 'Tips', '').length, 1);
  const byQuery = filterArticles(BLOG_ARTICLES, 'Semua', 'sanur');
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].slug, 'panduan-refleksi-setelah-keliling-bali');
  assert.equal(filterArticles(BLOG_ARTICLES, 'Semua', 'tidak-ditemukan-xyz').length, 0);
});

test('calculateReadingProgress clamps values safely between 0 and 100', () => {
  assert.equal(calculateReadingProgress(0, 1000, 1000), 0);
  assert.equal(calculateReadingProgress(-50, 2000, 800), 0);
  assert.equal(calculateReadingProgress(600, 2000, 800), 50);
  assert.equal(calculateReadingProgress(2500, 2000, 800), 100);
});

test('estimateSessionPrice scales duration, rounds to 5000, and multiplies by guests', () => {
  const balinese = SERVICE_OPTIONS[0]; // 150000
  assert.equal(estimateSessionPrice(balinese, 60, 1), 150000);
  assert.equal(estimateSessionPrice(balinese, 90, 1), 210000);
  assert.equal(estimateSessionPrice(balinese, 120, 2), 530000);

  const deepTissue = SERVICE_OPTIONS[1]; // 185000 -> 185000 * 1.4 = 259000 -> rounds to 260000
  assert.equal(estimateSessionPrice(deepTissue, 90, 1), 260000);
});

test('formatRupiah formats Indonesian currency without decimals', () => {
  const formatted = formatRupiah(150000);
  assert.match(formatted, /Rp/);
  assert.match(formatted, /150\.000/);
});
