import SectionHeader from "@/components/common/SectionHeader.jsx";
import ServiceCard from "@/components/cards/ServiceCard.jsx";
import { SERVICES } from "@/constants/data.js";

export default function ServicesSection() {
  return (
    <section id="dhamma-school" className="bg-[color:var(--soft-white)] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Temple Services"
          title="A Life of Practice & Learning"
          sub="Programmes that nurture wisdom, compassion and community."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
