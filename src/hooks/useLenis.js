import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function useLenis(reducedMotion) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: !reducedMotion });
    lenisRef.current = lenis;
    window.lenis = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (window.lenis === lenis) delete window.lenis;
    };
  }, [reducedMotion]);

  return lenisRef;
}
