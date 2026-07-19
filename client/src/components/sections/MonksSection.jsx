import SectionHeader from "@/components/common/SectionHeader.jsx";
import MonkCard from "@/components/cards/MonkCard.jsx";
import { MONKS } from "@/constants/data.js";

export default function MonksSection() {
  return (
    <section id="lineage" className="bg-ivory py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Monastic Lineage"
          title="The Renowned Monks"
          sub="A lineage of learned Theras who shaped the temple's enduring spirit."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {MONKS.map((m) => (
            <MonkCard key={m.name} monk={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
