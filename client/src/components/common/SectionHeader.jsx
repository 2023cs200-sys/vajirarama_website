export default function SectionHeader({ eyebrow, title, sub }) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <div className="ornament-divider mb-6 text-xs uppercase tracking-[0.4em]">
        {eyebrow}
      </div>
      <h2 className="font-serif text-4xl leading-tight text-maroon sm:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {sub}
        </p>
      )}
    </div>
  );
}
