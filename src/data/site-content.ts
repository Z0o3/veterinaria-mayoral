// Toda la información del negocio vive aquí. Cambia teléfono, horarios, textos o servicios desde este archivo.

export interface Review {
  name: string;
  text: string;
  rating?: number;
  source?: string;
  url?: string;
}
export interface TeamMember {
  name: string;
  role: string;
}
export interface FeaturedService {
  id: string;
  title: string;
  description: string;
  prices?: { label: string; value: string }[];
  whatsappMessage: string;
}
export interface GallerySlide extends GalleryImage {
  caption: string;
  video?: string;
}
export interface PromoSlide extends GalleryImage {
  whatsappMessage: string;
  cta: string;
}
export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const address = {
  street: "Calle Ojo de Agua #2418",
  neighborhood: "Col. La Hacienda",
  city: "Puebla",
  state: "Puebla",
  postalCode: "72570",
  reference: "Muy cerca de San Manuel y La Margarita. Estacionamiento amplio.",
};

const featuredServices: FeaturedService[] = [
  {
    id: "profilaxis",
    title: "Profilaxis dental para perros",
    description:
      "Limpieza dental profesional para perros con sarro y mal aliento. El precio depende del tamaño de tu perro.",
    prices: [
      { label: "Perro chico", value: "$400" },
      { label: "Perro mediano", value: "$450" },
      { label: "Perro grande", value: "$550" },
    ],
    whatsappMessage: "Hola, me gustaría apartar una cita de profilaxis dental para mi perro.",
  },
  {
    id: "estetica",
    title: "Estética canina",
    description: "Baño y corte realizados por estilistas profesionales.",
    whatsappMessage: "Hola, me gustaría información y precios de estética canina.",
  },
  {
    id: "domicilio",
    title: "Servicio a domicilio",
    description:
      "Recogemos y entregamos a tu mascota en la puerta de tu casa, sin costo extra en cualquier servicio.",
    whatsappMessage: "Hola, me gustaría solicitar el servicio a domicilio para mi mascota.",
  },
  {
    id: "consultas",
    title: "Consultas veterinarias",
    description: "Consulta con médicos veterinarios y precios pensados para todos los bolsillos.",
    whatsappMessage: "Hola, me gustaría agendar una consulta para mi mascota.",
  },
  {
    id: "rayos-x",
    title: "Rayos X digitales",
    description: "Estudios de rayos X digitales para tus mascotas, con precio veterinario. También a domicilio.",
    whatsappMessage: "Hola, me gustaría información sobre rayos X digitales para mi mascota.",
  },
];

const facility: GallerySlide[] = [
  { src: "/images/area-estetica.jpg", alt: "Tina de acero inoxidable con regadera para el baño de perros", width: 768, height: 960, caption: "Tina de baño del área de estética" },
  { src: "/images/cuarto-estetica.jpg", alt: "Área de estética con tina, secadora y mesa de arreglo", width: 768, height: 960, caption: "Área de estética" },
  { src: "/images/ropa-mascotas.jpg", alt: "Suéteres y disfraces para mascotas colgados en la tienda", width: 768, height: 1024, caption: "Ropa para mascotas" },
  { src: "/images/tienda-alimento.jpg", alt: "Estante con alimento para perros, gatos y conejos y arena para gato", width: 800, height: 1067, caption: "Alimento y arena para gato" },
  { src: "/images/mostrador.jpg", alt: "Mostrador con medicamentos y productos veterinarios", width: 800, height: 1067, caption: "Mostrador y medicamentos" },
  { src: "/images/transportadoras.jpg", alt: "Dos transportadoras para mascotas apiladas en la entrada de la clínica", width: 768, height: 1024, caption: "Entrada de la clínica" },
  { src: "/images/calle-estacionamiento.jpg", alt: "Calle frente a la clínica con un coche y una moto estacionados", width: 960, height: 720, caption: "Estacionamiento sobre la calle" },
];


const gallery: GallerySlide[] = [
  { src: "/images/video-consulta.jpg", alt: "Video: médica veterinaria atendiendo a un perro sobre la mesa de consulta", width: 540, height: 960, caption: "Así atendemos a tu mascota (video)", video: "/videos/consulta.mp4" },
  { src: "/images/consulta.jpg", alt: "Médico veterinario colocando una vía a un perro en consulta", width: 800, height: 1067, caption: "Consulta y tratamiento" },
  { src: "/images/limpieza-dental.jpg", alt: "Médica veterinaria realizando una limpieza dental a un perro", width: 720, height: 900, caption: "Profilaxis dental" },
  { src: "/images/rayos-x.jpg", alt: "Equipo de rayos X digitales y radiografía en la pantalla de una laptop", width: 720, height: 900, caption: "Rayos X digitales" },
  { src: "/images/hospitalizacion.jpg", alt: "Jaulas de acero inoxidable para hospitalización", width: 800, height: 1067, caption: "Área de hospitalización" },
  { src: "/images/gato-hospitalizado.jpg", alt: "Gato negro con vendaje y vía en la pata, en observación", width: 768, height: 960, caption: "Paciente felino en observación" },
  { src: "/images/gato-naranja.jpg", alt: "Gato naranja descansando entre las manos de un cuidador", width: 720, height: 900, caption: "Paciente felino" },
  { src: "/images/cliente-perro.jpg", alt: "Clienta con su perro beagle sentado a su lado, con una bolsa de alimento Pro Plan", width: 720, height: 960, caption: "Clientes con sus mascotas" },
  { src: "/images/cliente-gato.jpg", alt: "Clienta cargando a su gatito envuelto en una cobija rosa", width: 720, height: 960, caption: "Clientes con sus mascotas" },
  { src: "/images/luna-diploma.jpg", alt: "Luna, una perrita café con vendaje, junto a su diploma por superar el parvovirus", width: 720, height: 900, caption: "Luna superó el parvovirus" },
  { src: "/images/luna-despues.jpg", alt: "Luna, una perrita café sentada y sonriendo con su correa roja", width: 720, height: 800, caption: "Luna, ya como nueva" },
];

const promoSlides: PromoSlide[] = [
  { src: "/images/promo-vacuna.jpg", alt: "Promoción: vacuna séxtuple al 50 % con servicio a domicilio", width: 900, height: 900, whatsappMessage: "Hola, me gustaría información sobre la promoción de vacuna séxtuple al 50 %.", cta: "Pedir esta promoción" },
  { src: "/images/promo-desparasitacion.jpg", alt: "Promoción: desparasitación gratis en cualquier servicio, con recogida y entrega a domicilio sin costo extra", width: 900, height: 900, whatsappMessage: "Hola, me gustaría información sobre la desparasitación gratis con cualquier servicio.", cta: "Pedir esta promoción" },
  { src: "/images/promo-profilaxis.jpg", alt: "Promoción de profilaxis dental: $400 perro chico, $450 mediano y $550 grande", width: 900, height: 900, whatsappMessage: "Hola, me gustaría apartar una cita de profilaxis dental para mi perro.", cta: "Apartar cita" },
  { src: "/images/promo-rayos-x.jpg", alt: "Servicio radiológico: rayos X digitales para mascotas con precio veterinario y servicio a domicilio", width: 791, height: 1280, whatsappMessage: "Hola, me gustaría información sobre rayos X digitales para mi mascota.", cta: "Solicitar servicio" },
];


export const site = {
  name: "Veterinaria Mayoral",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veterinaria-mayoral.vercel.app",
  description:
    "Clínica veterinaria para todos los bolsillos, con estética canina realizada por estilistas profesionales, rayos X digitales, laboratorio y servicio a domicilio.",
  foundingDate: "2012-10-11",
  foundingYear: 2012,
  city: address.city,
  state: address.state,
  address,
  phone: { display: "222 157 8139", tel: "+522221578139" },
  landline: { display: "222 636 7792", tel: "+522226367792" },
  whatsapp: "522214431427",
  whatsappDisplay: "221 443 1427",
  whatsappButtonText: "Agenda una cita",
  whatsappMessage:
    "Hola, vi su página web y me gustaría recibir información para agendar una cita para mi mascota.",
  businessHours: {
    label: "Lunes a sábado",
    display: "10:30 a. m. a 8:00 p. m.",
    opens: "10:30",
    closes: "20:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    sunday: { label: "Domingos", display: "10:30 a. m. a 2:00 p. m.", opens: "10:30", closes: "14:00" },
  },
  socialNetworks: [
    { name: "Facebook", url: "https://www.facebook.com/share/1JYAVSA1tj/?mibextid=wwXIfr" },
  ],
  googleMapsUrl:
    "https://www.google.com/maps/place/veterinaria+mayoral+puebla/data=!4m2!3m1!1s0x85cfc09c46d35a97:0x5e371dde45747fa?sa=X&ved=1t:242&ictx=111",
  featuredServices,
  additionalServices: [
    { title: "Cirugías", description: "Procedimientos quirúrgicos en la clínica." },
    { title: "Ultrasonido", description: "Estudios de ultrasonido para apoyar el diagnóstico." },
    { title: "Vacunas", description: "Vacunación para tu mascota. Pregunta por precios y esquemas por WhatsApp." },
    { title: "Urgencias", description: "Escríbenos por WhatsApp antes de venir para confirmar disponibilidad." },
    { title: "Laboratorio", description: "Estudios de laboratorio para apoyar el diagnóstico de tu mascota." },
    { title: "Alimento y accesorios", description: "Alimento para perros, gatos y conejos, arena para gato, ropa y correas." },
  ],
  benefits: [
    "Precios accesibles, para todos los bolsillos",
    "Estética canina con estilistas profesionales",
    "Servicio a domicilio sin costo extra",
    "Rayos X digitales y laboratorio en la clínica",
    "Estacionamiento amplio",
  ],
  promoSlides,
  team: [
    { name: "MVZ Juan Carlos Contreras Mayoral", role: "Director" },
    { name: "MVZ Joel Gallegos", role: "Médico veterinario de guardia" },
    { name: "Dra. Daniela Toquero", role: "Médica veterinaria de guardia" },
    { name: "Iván García", role: "Groomer" },
  ] as TeamMember[],
  reviews: [] as Review[], // Agrega reseñas reales aquí; mientras esté vacío la sección no se muestra.
  faqs: [
    {
      q: "¿Cuánto cuesta la profilaxis dental?",
      a: "Para perros chicos cuesta $400, para medianos $450 y para grandes $550. Puedes apartar tu cita por WhatsApp.",
    },
    {
      q: "¿Cuánto cuestan la consulta, la estética canina y las vacunas?",
      a: "Escríbenos por WhatsApp y te confirmamos el precio.",
    },
    {
      q: "¿Cuál es el horario de atención?",
      a: "Atendemos de lunes a sábado, de 10:30 a. m. a 8:00 p. m., y los domingos de 10:30 a. m. a 2:00 p. m.",
    },
    {
      q: "¿Hacen servicio a domicilio?",
      a: "Sí. Recogemos y entregamos a tu mascota en la puerta de tu casa sin costo extra.",
    },
    {
      q: "¿Cuentan con rayos X?",
      a: "Sí, contamos con rayos X digitales para mascotas, con precio veterinario y servicio a domicilio.",
    },
    {
      q: "¿Dónde se encuentran y hay estacionamiento?",
      a: `Estamos en ${address.street}, ${address.neighborhood}, muy cerca de San Manuel y La Margarita. Tenemos estacionamiento amplio.`,
    },
  ],
  assets: {
    logo: { src: "/images/logo.png", width: 640, height: 225 },
    hero: {
      src: "/images/hero.jpg",
      alt: "Perro pomerania recién arreglado, sonriendo sobre la mesa de estética",
      width: 800,
      height: 1194,
    },
    facade: {
      src: "/images/fachada.jpg",
      alt: "Fachada amarilla de Veterinaria Mayoral con el letrero de servicios y horarios",
      width: 800,
      height: 1067,
    },
    gallery,
    facility,
  },
  seo: {
    grooming: {
      image: { src: "/images/estetica.jpg", alt: "Perro yorkie con corte de estética terminado", width: 720, height: 900 },
      points: [
        "Baño y corte realizados por estilistas profesionales",
        "Atendido por nuestro groomer, Iván García",
        "Servicio a domicilio: recogemos y entregamos a tu perro sin costo extra",
      ],
    },
    titleDefault: `Veterinaria en ${address.city}, ${address.state} | Veterinaria Mayoral`,
    description: `Veterinaria en ${address.city}: estética canina profesional, consultas, profilaxis dental, rayos X digitales, laboratorio y servicio a domicilio sin costo extra. Abierto de lunes a domingo.`,
    ogImage: "/images/hero.jpg",
  },
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Promociones", href: "#promociones" },
    { label: "Servicios", href: "#servicios" },
    { label: "Estética", href: "#estetica" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Equipo", href: "#equipo" },
    { label: "Opiniones", href: "#opiniones" },
    { label: "Galería", href: "#galeria" },
    { label: "Preguntas", href: "#preguntas" },
    { label: "Ubicación", href: "#contacto" },
  ],
};

export const fullAddress = [
  site.address.street,
  site.address.neighborhood,
  site.address.postalCode,
  `${site.address.city}, ${site.address.state}`,
]
  .filter(Boolean)
  .join(", ");

export const visibleNav = site.nav
  .filter((i) => i.href !== "#opiniones" || site.reviews.length > 0)
  .filter((i) => i.href !== "#equipo" || site.team.length > 0);
