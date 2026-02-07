import { useEffect } from 'react';
import Lenis from 'lenis';
import ScrollAnimation from './components/ScrollAnimation';
import Features from './components/Features';
import Specifications from './components/Specifications';
import CallToAction from './components/CallToAction';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full text-white bg-black">
      <ScrollAnimation />
      <Features />
      <Specifications />
      <CallToAction />
    </div>
  );
}

export default App;
