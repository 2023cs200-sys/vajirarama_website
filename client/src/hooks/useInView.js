import { useRef, useState, useEffect } from "react";

export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setV(true)),
      { threshold }
    );
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}
