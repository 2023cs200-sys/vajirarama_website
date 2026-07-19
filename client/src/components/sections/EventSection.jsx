import Countdown from "@/components/common/Countdown.jsx";
import EventCard from "@/components/cards/EventCard.jsx";
import { EVENTS } from "@/constants/data.js";

export default function EventSection() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-maroon py-28 text-ivory"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="ornament-divider mb-6 text-xs uppercase tracking-[0.4em] text-gold-light">
            Anniversary Events
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl">
            Countdown to Our 125th Vesak
          </h2>
          <p className="mt-4 text-ivory/80">
            Join us in Colombo and online as we honour a century and a quarter
            of the Dhamma.
          </p>
          <div className="mx-auto mt-10 max-w-2xl">
            <Countdown />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {EVENTS.map((e) => (
            <EventCard key={e.title} event={e} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="rounded-full bg-gradient-gold px-8 py-3 text-sm font-medium text-maroon-dark shadow-gold"
          >
            Register Online
          </a>
          <a
            href="#"
            className="rounded-full border border-ivory/40 px-8 py-3 text-sm text-ivory"
          >
            Volunteer With Us
          </a>
        </div>
      </div>
    </section>
  );
}
