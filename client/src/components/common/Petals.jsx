import { useMemo } from "react";

export default function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 20,
        dur: 18 + Math.random() * 14,
        size: 10 + Math.random() * 14,
        key: i,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.key}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            fontSize: p.size,
          }}
        >
          ❁
        </span>
      ))}
    </div>
  );
}
