import SectionHeader from "@/components/common/SectionHeader.jsx";
import { TESTIMONIALS } from "@/constants/data.js";

export default function TestimonialSection() {
  return (
    <section className="bg-ivory py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Voices of Devotion"
          title="Reflections from Our Community"
        />
        <div className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.a}
              className="rounded-3xl border border-gold/20 bg-card p-8 shadow-elegant"
            >
              <div className="mb-4 font-serif text-4xl leading-none text-gold">
                &ldquo;
              </div>
              <blockquote className="font-serif text-lg italic leading-relaxed text-charcoal">
                {t.q}
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-sm font-medium text-maroon">{t.a}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-stone">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
