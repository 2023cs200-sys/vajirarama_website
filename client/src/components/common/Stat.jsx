import { useCountUp } from "@/hooks/useCountUp.js";
import { useInView } from "@/hooks/useInView.js";

export default function Stat({ n, suffix, label }) {
  const [ref, v] = useInView();
  const val = useCountUp(n, v);
  return (
    <div ref={ref}>
      <div className="font-serif text-5xl text-gold-gradient sm:text-6xl">
        {val.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 text-xs uppercase tracking-[0.3em] text-ivory/70">
        {label}
      </div>
    </div>
  );
}
