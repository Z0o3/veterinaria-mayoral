import { site } from "@/data/site-content";
import { Carousel } from "./Carousel";

export function About() {
  return (
    <section id="nosotros" className="section bg-cream">
      <div className="container-x">
        <h2 className="h2">Veterinaria en {site.address.neighborhood} desde {site.foundingYear}</h2>
        <p className="mt-4 max-w-3xl">{site.description}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {site.benefits.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full bg-sun ring-2 ring-ink" />
              {b}
            </li>
          ))}
        </ul>
        <h3 className="mt-12 font-display text-2xl font-semibold">Conoce las instalaciones</h3>
        <div className="mt-5">
          <Carousel label="Instalaciones y tienda" slides={site.assets.facility} variant="photo" />
        </div>
      </div>
    </section>
  );
}
