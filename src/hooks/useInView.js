import { useEffect, useRef, useState } from "react";

export function useInView(reducedMotion = false) {
  const ref = useRef(null);
  const [inView, setInView] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(node);
            break;
          }
        }
      },
      { threshold: 0 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [reducedMotion]);

  return [ref, inView];
}
