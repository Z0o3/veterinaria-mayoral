import { site } from "@/data/site-content";

export function Reviews() {
  if (site.reviews.length === 0) return null;
  return (
    <section id="opiniones" className="section bg-cream">
      <div className="container-x">
        <h2 className="h2">Opiniones de nuestros clientes</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.reviews.map((r) => (
            <li key={r.name + r.text} className="rounded-2xl bg-white p-6">
              <blockquote>{r.text}</blockquote>
              <p className="mt-3 font-bold">
                {r.name}
                {r.rating ? <span className="font-normal"> · {r.rating}/5</span> : null}
              </p>
              {r.source &&
                (r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.source}</a>
                ) : (
                  <p className="text-sm">{r.source}</p>
                ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
