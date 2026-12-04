import { fullAddress, site, visibleNav } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="dark-surface bg-cocoa px-5 pb-24 pt-10 text-sand">
      <div className="container-x flex flex-col justify-between gap-4 md:flex-row">
        <div>
          <p className="font-display text-xl font-semibold text-white">{site.name}</p>
          <p>{fullAddress}</p>
          <p>Tel. {site.phone.display} / {site.landline.display} · WhatsApp {site.whatsappDisplay}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {visibleNav.map((i) => (
            <li key={i.href}><a href={i.href} className="inline-flex min-h-10 items-center underline">{i.label}</a></li>
          ))}
        </ul>
      </div>
      <p className="container-x mt-6 text-sm">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
