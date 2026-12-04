import { site } from "@/data/site-content";

export function Faq() {
  return (
    <section id="preguntas" className="section">
      <div className="container-x max-w-3xl">
        <h2 className="h2">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {site.faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="font-display text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
