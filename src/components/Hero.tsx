import Image from "next/image";
import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";
import { WhatsAppIcon } from "./Icons";

export function Hero() {
  const signals = [
    { title: `Desde ${site.foundingYear}`, text: "atendiendo mascotas" },
    { title: site.businessHours.label, text: `${site.businessHours.display} · Domingos hasta las 2 p. m.` },
    { title: "A domicilio", text: "sin costo extra" },
    { title: "Estética", text: "con estilistas profesionales" },
  ];
  return (
    <section id="inicio" className="scroll-mt-20 bg-cream">
      <div className="container-x grid items-center gap-10 px-5 py-12 md:grid-cols-[1.15fr_1fr] md:py-20">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Veterinaria en {site.city} con estética canina profesional y servicio a domicilio
          </h1>
          <p className="mt-5 max-w-xl text-lg">
            Baño y corte con estilistas profesionales, más consultas, rayos X digitales, laboratorio y profilaxis dental, con precios para todos los bolsillos.
            Ubicados en {site.address.neighborhood}, {site.city}.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <WhatsAppIcon /> {site.whatsappButtonText}
            </a>
            <a href="#servicios" className="btn-ghost">Ver servicios</a>
          </div>
        </div>
        <Image
          src={site.assets.hero.src}
          alt={site.assets.hero.alt}
          width={site.assets.hero.width}
          height={site.assets.hero.height}
          priority
          sizes="(min-width: 768px) 40vw, 100vw"
          className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] border-4 border-ink object-cover"
        />
      </div>
      <ul className="container-x grid grid-cols-2 gap-3 px-5 pb-10 md:grid-cols-4">
        {signals.map((s) => (
          <li key={s.title} className="rounded-xl border border-ink/15 bg-white px-4 py-3">
            <p className="font-display text-lg font-semibold">{s.title}</p>
            <p className="text-sm">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
