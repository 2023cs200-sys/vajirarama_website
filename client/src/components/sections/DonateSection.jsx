import emblemImg from "@/assets/images/emblem.png";

export default function DonateSection() {
  const tiers = [
    "Temple Development",
    "Dhamma School",
    "Library Restoration",
    "Social Services",
    "Support 125th Anniversary",
  ];
  return (
    <section
      id="donate"
      className="relative overflow-hidden bg-gradient-maroon py-28 text-ivory"
    >
      <img
        src={emblemImg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 opacity-10"
      />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="ornament-divider mb-6 text-xs uppercase tracking-[0.4em] text-gold-light">
          Dāna · The Gift of Giving
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl">
          Support 125 Years of the Dhamma
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-ivory/80">
          Your generosity keeps the light of Siri Vajirarama burning for
          generations to come. Every contribution — great or small — is a merit
          shared.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {tiers.map((t) => (
            <button
              key={t}
              className="rounded-full border border-gold/40 bg-maroon-dark/40 px-5 py-2 text-sm backdrop-blur transition-colors hover:bg-gold hover:text-maroon-dark"
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-10">
          <a
            href="#"
            className="inline-block rounded-full bg-gradient-gold px-10 py-4 text-sm font-medium tracking-wider text-maroon-dark shadow-gold"
          >
            Make an Offering
          </a>
        </div>
      </div>
    </section>
  );
}
