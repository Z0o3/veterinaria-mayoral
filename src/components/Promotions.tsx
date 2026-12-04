import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";
import { Carousel } from "./Carousel";

export function Promotions() {
  if (site.promoSlides.length === 0) return null;
  const slides = site.promoSlides.map((p) => ({ ...p, href: waLink(p.whatsappMessage), caption: undefined }));
  return (
    <section id="promociones" className="section bg-white">
      <div className="container-x">
        <h2 className="h2">Promociones y servicios con precio</h2>
        <p className="mt-3 max-w-2xl">Pregunta por las condiciones vigentes de cada promoción por WhatsApp.</p>
        <div className="mt-8">
          <Carousel label="Promociones" slides={slides} variant="promo" />
        </div>
      </div>
    </section>
  );
}
