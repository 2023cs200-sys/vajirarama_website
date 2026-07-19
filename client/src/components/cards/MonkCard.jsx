export default function MonkCard({ monk }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-card shadow-elegant transition-transform duration-500 hover:-translate-y-2">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={monk.img}
          alt={monk.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={900}
          height={1200}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/90 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
          <div className="text-xs uppercase tracking-[0.3em] text-gold-light">
            {monk.years}
          </div>
          <h3 className="mt-1 font-serif text-2xl">{monk.name}</h3>
          <p className="mt-1 text-sm text-ivory/80">{monk.role}</p>
        </div>
      </div>
    </article>
  );
}
