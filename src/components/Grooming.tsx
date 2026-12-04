import Image from "next/image";
import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";
import { WhatsAppIcon } from "./Icons";

export function Grooming() {
  const g = site.seo.grooming;
  return (
    <section id="estetica" className="section bg-ink text-white dark-surface">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Image
          src={g.image.src}
          alt={g.image.alt}
          width={g.image.width}
          height={g.image.height}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] border-4 border-sun object-cover"
          loading="lazy"
        />
        <div>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Estética canina profesional en {site.city}
          </h2>
          <p className="mt-4 text-sand">
            Tu perro sale con el baño y el corte hechos por estilistas profesionales, en la misma clínica donde
            lo atienden sus médicos.
          </p>
          <ul className="mt-6 space-y-3">
            {g.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full bg-sun" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href={waLink("Hola, me gustaría información y precios de estética canina.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            <WhatsAppIcon /> Pregunta precios de estética
          </a>
        </div>
      </div>
    </section>
  );
}
