import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Grooming } from "@/components/Grooming";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PatientsGallery } from "@/components/PatientsGallery";
import { Promotions } from "@/components/Promotions";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { fullAddress, site } from "@/data/site-content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.assets.hero.src}`,
  logo: `${site.url}${site.assets.logo.src}`,
  description: site.description,
  telephone: [site.phone.tel, site.landline.tel],
  foundingDate: site.foundingDate,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.neighborhood}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
    addressCountry: "MX",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.businessHours.days,
      opens: site.businessHours.opens,
      closes: site.businessHours.closes,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: site.businessHours.sunday.opens,
      closes: site.businessHours.sunday.closes,
    },
  ],
  sameAs: site.socialNetworks.map((s) => s.url),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="contenido">
        <Hero />
        <Promotions />
        <Services />
        <Grooming />
        <Cta title="¿Tu mascota necesita atención?" text="Escríbenos por WhatsApp y te ayudamos a agendar." />
        <About />
        <PatientsGallery />
        <Team />
        <Reviews />
        <Faq />
        <Contact />
        <Cta title={`Veterinaria en ${site.city}, abierta de lunes a domingo`} text={fullAddress} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
