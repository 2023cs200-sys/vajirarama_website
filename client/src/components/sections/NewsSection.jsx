import SectionHeader from "@/components/common/SectionHeader.jsx";
import NewsCard from "@/components/cards/NewsCard.jsx";

const posts = [
  { tag: "Announcement", date: "Apr 12, 2026", title: "125th Anniversary Programme Unveiled" },
  { tag: "Update", date: "Mar 30, 2026", title: "Restoration of the Historic Manuscript Wing" },
  { tag: "Community", date: "Mar 08, 2026", title: "Dhamma School Welcomes 200 New Students" },
];

export default function NewsSection() {
  return (
    <section className="bg-[color:var(--soft-white)] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="News & Notices" title="From the Temple" />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <NewsCard key={p.title} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
