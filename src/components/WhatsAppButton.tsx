import { site } from "@/data/site-content";
import { waLink } from "@/lib/links";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppButton() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.whatsappButtonText} por WhatsApp`}
      className="fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-sun text-ink shadow-lg hover:bg-[#e8b520] md:h-auto md:w-auto md:gap-2 md:px-5 md:py-3 md:font-bold"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
}
