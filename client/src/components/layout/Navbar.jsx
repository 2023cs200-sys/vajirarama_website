import { useState, useEffect } from "react";
import emblemImg from "@/assets/images/emblem.png";
import { NAV_ITEMS } from "@/constants/data.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onS);
    return () => window.removeEventListener("scroll", onS);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "glass-nav py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={emblemImg}
            alt=""
            width={42}
            height={42}
            className="h-10 w-10 drop-shadow"
          />
          <div className="leading-tight">
            <div
              className={`font-serif text-lg ${
                scrolled ? "text-maroon" : "text-ivory"
              }`}
            >
              Siri Vajirarama
            </div>
            <div
              className={`text-[10px] uppercase tracking-[0.3em] ${
                scrolled ? "text-stone" : "text-gold-light"
              }`}
            >
              Est. 1901 · Colombo
            </div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.slice(0, 8).map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase().replace(/\s+/g, "-")}`}
              className={`text-sm transition-colors ${
                scrolled
                  ? "text-charcoal hover:text-maroon"
                  : "text-ivory/90 hover:text-gold-light"
              }`}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang((l) => (l === "EN" ? "සි" : "EN"))}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              scrolled
                ? "border-maroon/20 text-maroon"
                : "border-ivory/40 text-ivory"
            }`}
          >
            {lang === "EN" ? "සිං | EN" : "EN | සි"}
          </button>
          <a
            href="#donate"
            className="hidden rounded-full bg-gradient-gold px-5 py-2 text-xs font-medium tracking-wider text-maroon-dark shadow-gold sm:inline-block"
          >
            Donate
          </a>
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden ${scrolled ? "text-maroon" : "text-ivory"}`}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="glass-nav mt-2 border-t border-gold/20 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-charcoal"
              >
                {n}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
