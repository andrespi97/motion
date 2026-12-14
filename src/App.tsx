import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import HashScroll from './components/HashScroll';
import Hero from './components/Hero';
import RecentProjects from './components/RecentProjects';
import About from './components/About';
import TextGrainFilter from './components/TextGrainFilter';
const Footer = lazy(() => import('./components/Footer'));

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="bg-bg min-h-screen text-text-primary selection:bg-accent/30 selection:text-text-primary">
          <TextGrainFilter />
          <HashScroll />
          <Navbar />
          <main>
            <Hero />
            <RecentProjects />
            <About />
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
