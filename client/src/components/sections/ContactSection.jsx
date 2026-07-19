import SectionHeader from "@/components/common/SectionHeader.jsx";

export default function ContactSection() {
  const info = [
    ["Opening Hours", "Daily · 5:00 AM – 9:00 PM"],
    ["Location", "Vajira Road, Bambalapitiya, Colombo 04"],
    ["Dress Code", "Respectful attire — white preferred"],
    ["Parking", "Free parking available on premises"],
    ["Daily Pooja", "Morning · 6:00 AM  ·  Evening · 6:30 PM"],
  ];
  return (
    <section id="contact" className="bg-ivory py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Visitor Information" title="Plan Your Pilgrimage" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            {info.map(([k, v]) => (
              <div
                key={k}
                className="rounded-2xl border border-gold/20 bg-card p-5"
              >
                <div className="text-xs uppercase tracking-[0.3em] text-gold">
                  {k}
                </div>
                <div className="mt-1 text-foreground">{v}</div>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-3xl shadow-elegant lg:col-span-2">
            <iframe
              title="Temple location"
              src="https://www.google.com/maps?q=Siri+Vajirarama+Purana+Viharaya+Colombo&output=embed"
              className="h-full min-h-[400px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
