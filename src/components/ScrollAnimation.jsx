import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 200;
const images = [];

// preload images
const preloadImages = () => {
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    const index = i.toString().padStart(3, '0');
    img.src = `/images/ezgif-frame-${index}.png`;
    images.push(img);
  }
};

preloadImages();

const ScrollAnimation = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const frameRef = useRef({ value: 0 });
  const textRefs = useRef([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const check = () => {
      if (images.every(img => img.complete)) {
        setLoaded(true);
      } else {
        setTimeout(check, 100);
      }
    };
    check();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(frameRef.current.value);
    };

    const render = (index) => {
      const img = images[Math.floor(index)];
      if (!img) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ✅ REFINED SCALING & POSITIONING
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;

      // "Contain" logic with 80% padding
      let scale;
      if (canvasRatio > imgRatio) {
        // Canvas is wider than image
        scale = (canvas.height / img.height) * 1.2;
      } else {
        // Canvas is taller than image
        scale = (canvas.width / img.width) * 1.2;
      }

      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;
      const x = (canvas.width - drawWidth) / 2;
      const y = (canvas.height - drawHeight) / 2;

      ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    window.addEventListener('resize', resize);
    resize();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 5}`,
        scrub: 1,
        pin: true,
        onUpdate: () => render(frameRef.current.value),
      },
    });

    tl.to(frameRef.current, {
      value: frameCount - 1,
      ease: 'none',
      duration: 1,
    });

    return () => {
      window.removeEventListener('resize', resize);
      tl.kill();
    };
  }, [loaded]);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black">
      <h1 className="relative z-50 left-[300px] top-[300px] text-white text-9xl opacity-45">Head Phone Era</h1>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-screen"
      />

      {!loaded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white">
          <div className="text-center">
            <div className="text-4xl font-bold animate-pulse">SONY</div>
            <div className="text-xs tracking-[0.4em] text-white/50">
              LOADING EXPERIENCE
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollAnimation;
