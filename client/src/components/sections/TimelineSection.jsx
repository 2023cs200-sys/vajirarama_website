import SectionHeader from "@/components/common/SectionHeader.jsx";
import TimelineCard from "@/components/cards/TimelineCard.jsx";
import { MILESTONES } from "@/constants/data.js";

export default function TimelineSection() {
  return (
    <section id="history" className="bg-[color:var(--soft-white)] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Temple Timeline"
          title="Moments Etched in Time"
        />
        <div className="overflow-x-auto pb-6">
          <div className="flex min-w-max gap-6">
            {MILESTONES.map((m) => (
              <TimelineCard key={m.year} milestone={m} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
