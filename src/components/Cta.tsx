import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";
import { WhatsAppIcon } from "./Icons";

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="dark-surface bg-ink px-5 py-12 text-white">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold md:text-3xl">{title}</h2>
          <p className="mt-1 text-sand">{text}</p>
        </div>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
          <WhatsAppIcon /> {site.whatsappButtonText}
        </a>
      </div>
    </section>
  );
}
