import { site } from "@/data/site-content";
import { Carousel } from "./Carousel";

export function PatientsGallery() {
  if (site.assets.gallery.length === 0) return null;
  return (
    <section id="galeria" className="section bg-cream">
      <div className="container-x">
        <h2 className="h2">La clínica y nuestros pacientes</h2>
        <p className="mt-3 max-w-2xl">Algunas de las mascotas que han pasado por Veterinaria Mayoral y el trabajo del día a día.</p>
        <div className="mt-8">
          <Carousel label="Galería de la clínica y pacientes" slides={site.assets.gallery} variant="photo" />
        </div>
      </div>
    </section>
  );
}
