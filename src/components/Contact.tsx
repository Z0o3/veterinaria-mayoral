import Image from "next/image";
import { site } from "@/data/site-content";
import { mapsLink, waLink } from "@/lib/links";
import { PinIcon, WhatsAppIcon } from "./Icons";

export function Contact() {
  const a = site.address;
  return (
    <section id="contacto" className="section bg-cream">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h2">Ubicación y horarios</h2>
          <address className="mt-5 not-italic">
            <p className="font-bold">{site.name}</p>
            <p>{a.street}, {a.neighborhood}</p>
            <p>{a.city}, {a.state}{a.postalCode ? `, C.P. ${a.postalCode}` : ""}</p>
            <p className="mt-2">{a.reference}</p>
          </address>
          <p className="mt-5 font-bold">Horario</p>
          <p>{site.businessHours.label}: {site.businessHours.display}</p>
          <p>{site.businessHours.sunday.label}: {site.businessHours.sunday.display}</p>
          <p className="mt-5 font-bold">Contacto</p>
          <ul className="space-y-1">
            <li>Teléfono: <a href={`tel:${site.phone.tel}`} className="font-semibold underline">{site.phone.display}</a></li>
            <li>Teléfono fijo: <a href={`tel:${site.landline.tel}`} className="font-semibold underline">{site.landline.display}</a></li>
            <li>WhatsApp: <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{site.whatsappDisplay}</a></li>
            {site.socialNetworks.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{s.name}</a></li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-ghost"><PinIcon /> Cómo llegar</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary"><WhatsAppIcon /> {site.whatsappButtonText}</a>
          </div>
        </div>
        <Image
          src={site.assets.facade.src}
          alt={site.assets.facade.alt}
          width={site.assets.facade.width}
          height={site.assets.facade.height}
          loading="lazy"
          className="h-auto w-full max-w-xs self-start rounded-2xl border-4 border-ink"
        />
      </div>
    </section>
  );
}
