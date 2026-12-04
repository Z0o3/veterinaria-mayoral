import { site } from "@/data/site-content";

export function Team() {
  if (site.team.length === 0) return null;
  return (
    <section id="equipo" className="section">
      <div className="container-x">
        <h2 className="h2">Nuestro equipo</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.team.map((m) => (
            <li key={m.name} className="rounded-2xl border border-ink/15 p-5">
              <p className="font-display text-xl font-semibold">{m.name}</p>
              <p>{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
