import legacyImg from "@/assets/images/legacy.jpg";
import Stat from "@/components/common/Stat.jsx";

export default function LegacySection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-maroon py-28 text-ivory"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gold/10 blur-2xl" />
          <img
            src={legacyImg}
            alt="Historic Siri Vajirarama Temple"
            className="relative rounded-3xl shadow-elegant"
            width={1200}
            height={1400}
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-gold/40 bg-maroon-dark/80 px-6 py-4 backdrop-blur md:block">
            <div className="text-xs uppercase tracking-[0.3em] text-gold-light">
              Circa
            </div>
            <div className="font-serif text-3xl">1901</div>
          </div>
        </div>
        <div>
          <div className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-light">
            Our Legacy
          </div>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            A Sanctuary of Wisdom Since 1901
          </h2>
          <p className="mt-6 leading-relaxed text-ivory/85">
            Founded amid the great Buddhist revival, Siri Vajirarama Temple has
            stood as a quiet mountain of learning, meditation and compassion for
            over a century. Under the guidance of illustrious monks, it has
            shaped Sri Lanka&apos;s Sāsana and touched millions of lives across
            the world.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8">
            <Stat n={125} suffix="+" label="Years of Service" />
            <Stat n={10000} suffix="+" label="Devotees Served" />
            <Stat n={100} suffix="+" label="Years of Dhamma Education" />
            <Stat n={5000000} label="Lives Inspired" />
          </div>
        </div>
      </div>
    </section>
  );
}
