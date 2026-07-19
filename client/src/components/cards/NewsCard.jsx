export default function NewsCard({ post }) {
  return (
    <article className="group rounded-3xl border border-gold/20 bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-elegant">
      <div className="text-xs uppercase tracking-[0.3em] text-gold">
        {post.tag} · {post.date}
      </div>
      <h3 className="mt-3 font-serif text-2xl text-maroon">{post.title}</h3>
      <a
        className="mt-6 inline-flex items-center gap-2 text-sm text-maroon"
        href="#"
      >
        Read more{" "}
        <span className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
    </article>
  );
}
