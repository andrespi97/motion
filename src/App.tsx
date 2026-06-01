import { lazy, Suspense, useEffect } from 'react';
import { preconnect } from 'react-dom';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentProjects from './components/RecentProjects';
const FeaturedArticles = lazy(() => import('./components/FeaturedArticles'));
const Explorations = lazy(() => import('./components/Explorations'));
const Stats = lazy(() => import('./components/Stats'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  useEffect(() => {
    preconnect('https://images.unsplash.com');
  }, []);

  return (
    <SmoothScroll>
      <div className="bg-bg min-h-screen text-text-primary selection:bg-accent/30 selection:text-text-primary">
        <Navbar />
        <main>
          <Hero />
          <RecentProjects />
          <Suspense fallback={null}>
            <FeaturedArticles />
            <Explorations />
            <Stats />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </SmoothScroll>
  );
}

export default App;
