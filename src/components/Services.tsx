import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";

export function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container-x">
        <h2 className="h2">Servicios veterinarios en {site.city}</h2>
        <p className="mt-3 max-w-2xl">Lo que más nos piden y lo que puedes agendar directamente por WhatsApp.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.featuredServices.map((s) => (
            <article
              key={s.id}
              className={`flex flex-col rounded-2xl border border-ink/15 bg-cream p-6 ${s.prices ? "lg:col-span-2" : ""}`}
            >
              <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2">{s.description}</p>
              {s.prices && (
                <dl className="mt-4 grid grid-cols-3 gap-3">
                  {s.prices.map((p) => (
                    <div key={p.label} className="rounded-xl bg-white px-3 py-3 text-center">
                      <dt className="text-sm">{p.label}</dt>
                      <dd className="font-display text-2xl font-semibold text-clay">{p.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <a
                href={waLink(s.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-12 items-center font-bold text-ink underline decoration-sun decoration-4 underline-offset-4 hover:text-sky"
              >
                Preguntar por WhatsApp<span className="sr-only">: {s.title}</span>
              </a>
            </article>
          ))}
        </div>

        <h3 className="mt-14 font-display text-2xl font-semibold">También ofrecemos</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {site.additionalServices.map((s) => (
            <li key={s.title} className="rounded-xl border border-ink/15 px-5 py-4">
              <p className="font-bold">{s.title}</p>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
