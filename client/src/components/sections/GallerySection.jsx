import { useState } from "react";
import SectionHeader from "@/components/common/SectionHeader.jsx";
import g1 from "@/assets/images/gallery1.jpg";
import g2 from "@/assets/images/gallery2.jpg";
import g3 from "@/assets/images/gallery3.jpg";
import heroImg from "@/assets/images/hero-temple.jpg";
import legacyImg from "@/assets/images/legacy.jpg";

export default function GallerySection() {
  const [split, setSplit] = useState(50);
  return (
    <section id="gallery" className="bg-ivory py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Digital Heritage"
          title="A Living Archive"
          sub="Explore historic photographs, sacred spaces and the evolving story of our temple."
        />
        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[g1, g2, g3, heroImg].map((src, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-maroon-dark/0 transition-colors group-hover:bg-maroon-dark/20" />
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-gold/20 bg-card p-6 shadow-elegant">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-stone">
                Then vs Now
              </div>
              <h3 className="mt-1 font-serif text-2xl text-maroon">
                Drag to reveal a century of change
              </h3>
            </div>
            <div className="hidden gap-3 sm:flex">
              <a
                href="#"
                className="rounded-full border border-maroon/20 px-5 py-2 text-sm text-maroon"
              >
                Virtual Tour
              </a>
              <a
                href="#"
                className="rounded-full bg-gradient-maroon px-5 py-2 text-sm text-ivory"
              >
                Watch Documentary
              </a>
            </div>
          </div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl select-none">
            <img
              src={heroImg}
              alt="Now"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <img
                src={legacyImg}
                alt="Then"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div
              className="absolute inset-y-0 flex w-1 items-center justify-center bg-gold shadow-gold"
              style={{ left: `${split}%`, transform: "translateX(-50%)" }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-maroon-dark shadow-gold">
                ⇋
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label="Reveal slider"
            />
            <div className="absolute left-4 top-4 rounded-full bg-maroon-dark/70 px-3 py-1 text-xs uppercase tracking-widest text-ivory backdrop-blur">
              1901
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-ivory/80 px-3 py-1 text-xs uppercase tracking-widest text-maroon backdrop-blur">
              2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
