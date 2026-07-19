export default function TimelineCard({ milestone }) {
  return (
    <div className="w-72 flex-shrink-0 rounded-3xl border border-gold/20 bg-card p-6 shadow-elegant">
      <div className="font-serif text-4xl text-gold-gradient">
        {milestone.year}
      </div>
      <h4 className="mt-2 font-serif text-xl text-maroon">
        {milestone.title}
      </h4>
      <p className="mt-2 text-sm text-muted-foreground">{milestone.text}</p>
    </div>
  );
}
