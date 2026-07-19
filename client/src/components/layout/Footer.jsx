import emblemImg from "@/assets/images/emblem.png";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-maroon-dark text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={emblemImg} alt="" width={48} height={48} className="h-12 w-12" />
            <div>
              <div className="font-serif text-xl">Siri Vajirarama</div>
              <div className="text-xs uppercase tracking-[0.3em] text-gold-light">
                1901 — 2026
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-ivory/70">
            A sanctuary of wisdom in the heart of Colombo, honouring 125 years
            of the Dhamma.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gold">
            Explore
          </div>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {["About", "History", "Events", "Gallery", "Donate", "Contact"].map(
              (l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}>{l}</a>
                </li>
              )
            )}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gold">
            Contact
          </div>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>Vajira Road, Bambalapitiya</li>
            <li>Colombo 04, Sri Lanka</li>
            <li>+94 11 258 XXXX</li>
            <li>info@vajirarama.lk</li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gold">
            Newsletter
          </div>
          <p className="mt-4 text-sm text-ivory/70">
            Receive Dhamma reflections and anniversary updates.
          </p>
          <form className="mt-4 flex overflow-hidden rounded-full border border-gold/30">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent px-4 py-2 text-sm placeholder:text-ivory/50 focus:outline-none"
            />
            <button className="bg-gradient-gold px-5 text-xs font-medium text-maroon-dark">
              Subscribe
            </button>
          </form>
          <div className="mt-6 flex gap-3 text-lg">
            <a
              href="#"
              aria-label="Facebook"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold/30"
            >
              f
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold/30"
            >
              ▶
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold/30"
            >
              ◎
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gold/20 py-6 text-center text-xs text-ivory/50">
        © 1901 — 2026 Siri Vajirarama Purana Viharaya · Colombo, Sri Lanka. All
        rights reserved.
      </div>
    </footer>
  );
}
