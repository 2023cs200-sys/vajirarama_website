import { useMemo, useState, useEffect } from "react";

export default function Countdown() {
  const target = useMemo(() => new Date("2026-05-22T06:00:00").getTime(), []);
  const [t, setT] = useState(target - Date.now());
  useEffect(() => {
    const id = setInterval(() => setT(target - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const d = Math.max(0, Math.floor(t / 86400000));
  const h = Math.max(0, Math.floor((t % 86400000) / 3600000));
  const m = Math.max(0, Math.floor((t % 3600000) / 60000));
  const s = Math.max(0, Math.floor((t % 60000) / 1000));
  const cells = [
    ["Days", d],
    ["Hours", h],
    ["Minutes", m],
    ["Seconds", s],
  ];
  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-6">
      {cells.map(([lbl, v]) => (
        <div
          key={lbl}
          className="rounded-2xl border border-gold/30 bg-ivory/60 px-2 py-4 text-center backdrop-blur sm:px-6 sm:py-6"
        >
          <div className="font-serif text-3xl text-maroon sm:text-5xl">
            {String(v).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-stone sm:text-xs">
            {lbl}
          </div>
        </div>
      ))}
    </div>
  );
}
