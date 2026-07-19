export default function EventCard({ event }) {
  return (
    <article className="group flex items-start justify-between rounded-3xl border border-gold/25 bg-maroon-dark/50 p-8 backdrop-blur transition-all hover:border-gold/60">
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-gold-light">
          {event.tag} · {event.date}
        </div>
        <h3 className="mt-2 font-serif text-2xl">{event.title}</h3>
        <p className="mt-1 text-sm text-ivory/70">{event.place}</p>
      </div>
      <span className="mt-2 text-2xl text-gold transition-transform group-hover:translate-x-1">
        →
      </span>
    </article>
  );
}
