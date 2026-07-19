import heroImg from "@/assets/images/hero-temple.jpg";
import emblemImg from "@/assets/images/emblem.png";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Siri Vajirarama Temple at sunrise"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 text-center">
        <div className="relative mb-8 animate-fade-up">
          <img
            src={emblemImg}
            alt="125 Years emblem"
            width={180}
            height={180}
            className="h-32 w-32 animate-emblem-pulse sm:h-44 sm:w-44"
          />
          <div className="absolute inset-0 animate-emblem-spin rounded-full border border-dashed border-gold/40" />
        </div>
        <p className="animate-fade-up text-xs uppercase tracking-[0.5em] text-gold-light [animation-delay:120ms]">
          1901 — 2026 · Colombo
        </p>
        <h1 className="mt-6 max-w-4xl animate-fade-up font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl md:text-7xl [animation-delay:240ms]">
          125 Years of Preserving the{" "}
          <span className="text-gold-gradient italic">Light of the Dhamma</span>
        </h1>
        <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-ivory/85 sm:text-lg [animation-delay:360ms]">
          Since 1901, Siri Vajirarama Temple has inspired generations through
          wisdom, compassion, education and spiritual guidance.
        </p>
        <div className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row [animation-delay:480ms]">
          <a
            href="#about"
            className="rounded-full bg-gradient-gold px-8 py-3 text-sm font-medium tracking-wider text-maroon-dark shadow-gold transition-transform hover:scale-[1.03]"
          >
            Explore Our Journey
          </a>
          <a
            href="#events"
            className="rounded-full border border-ivory/40 px-8 py-3 text-sm font-medium tracking-wider text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/10"
          >
            Anniversary Events
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ivory/70">
        <div className="text-[10px] uppercase tracking-[0.4em]">Scroll</div>
        <div className="mx-auto mt-2 h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
