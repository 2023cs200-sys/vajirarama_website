export default function ServiceCard({ service }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-gold text-2xl shadow-gold">
        {service.icon}
      </div>
      <h3 className="font-serif text-2xl text-maroon">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {service.text}
      </p>
    </div>
  );
}
