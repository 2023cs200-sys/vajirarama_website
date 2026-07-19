import SectionHeader from "@/components/common/SectionHeader.jsx";
import { MILESTONES } from "@/constants/data.js";

export default function AnniversarySection() {
  return (
    <section id="125-years" className="relative bg-ivory py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="A Sacred Milestone"
          title={
            <>
              Celebrating{" "}
              <span className="text-gold-gradient">125 Years</span>
            </>
          }
          sub="A journey woven through Sri Lanka's spiritual, cultural and scholarly awakening."
        />
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold via-gold/40 to-transparent md:block" />
          <div className="space-y-14">
            {MILESTONES.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={m.year}
                  className={`relative grid gap-4 md:grid-cols-2 md:gap-16 ${
                    left ? "" : "md:[&>*:first-child]:order-2"
                  }`}
                >
                  <div className={`md:text-${left ? "right" : "left"}`}>
                    <div className="font-serif text-5xl text-gold">
                      {m.year}
                    </div>
                    <h3 className="mt-1 font-serif text-2xl text-maroon">
                      {m.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{m.text}</p>
                  </div>
                  <div className="absolute left-1/2 top-3 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-gold ring-4 ring-ivory md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
