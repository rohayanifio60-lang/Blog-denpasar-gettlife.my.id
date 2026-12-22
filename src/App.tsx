import { SiteHeader } from './components/SiteHeader';
import { EditorialHero } from './components/EditorialHero';
import { ReviewSection } from './components/ReviewSection';
import { TopFiveComparison } from './components/TopFiveComparison';
import { BookingGuide } from './components/BookingGuide';
import { ArticlesSection } from './components/ArticlesSection';
import { FaqSection } from './components/FaqSection';
import { SiteFooter } from './components/SiteFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <SiteHeader />
      <main className="flex-1">
        <EditorialHero />
        <ReviewSection />
        <TopFiveComparison />
        <BookingGuide />
        <ArticlesSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
