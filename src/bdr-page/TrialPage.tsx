import { useEffect, useLayoutEffect } from 'react';
import './campaign.css';
import { startPage } from './behavior';
import { startRep } from './rep';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { Setup } from './sections/Setup';
import { Support } from './sections/Support';
import { Terms } from './sections/Terms';
import { Footer } from './sections/Footer';

const useStart = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Finished design. Leave the words as they are; the look lives in campaign.css.
export default function TrialPage() {
  useStart(() => { const stops = [startPage(), startRep()]; return () => stops.forEach(stop => stop()); }, []);
  return (
    <div className="hl-trial">
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <Setup />
        <Support />
        <Terms />
      </main>
      <Footer />
      <p className="toast" role="status" data-toast="" />
    </div>
  );
}
