import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MobileBottomNav, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StudentLeadPopup } from './components/StudentLeadPopup';
import { PageSkeleton } from './components/Skeleton';
import { initMetaPixel, trackPageView } from './lib/metaPixel';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const PlaylistPlayerPage = lazy(() =>
  import('./pages/PlaylistPlayerPage').then((m) => ({
    default: m.PlaylistPlayerPage,
  })),
);
const ResultsPage = lazy(() =>
  import('./pages/ResultsPage').then((m) => ({ default: m.ResultsPage })),
);
const StartCounselingPage = lazy(() =>
  import('./pages/StartCounselingPage').then((m) => ({
    default: m.StartCounselingPage,
  })),
);
const FaqsPage = lazy(() =>
  import('./pages/FaqsPage').then((m) => ({ default: m.FaqsPage })),
);

function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  return null;
}

export function App() {
  useEffect(() => {
    initMetaPixel();
  }, []);

  return (
    <BrowserRouter>
      <RouteTracker />
      <div className="flex min-h-screen flex-col bg-black pb-20 text-white md:pb-0">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/playlists" element={<PlaylistPlayerPage />} />
              <Route path="/playlists/:playlistId" element={<PlaylistPlayerPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/start" element={<StartCounselingPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <MobileBottomNav />
        <StudentLeadPopup />
      </div>
    </BrowserRouter>
  );
}

export default App;
