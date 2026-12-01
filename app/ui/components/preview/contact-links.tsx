import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/content/profile";

/** Email · WhatsApp · LinkedIn row shared by the hero and the About section. */
export function ContactLinks({ className }: { className: string }) {
  const item = `${className} text-lg font-extralight flex items-center gap-1`;
  return (
    <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-1 sm:gap-4">
      <span className={item}>
        {CONTACT.email}{" "}
        <a
          href={`mailto:${CONTACT.email}`}
          aria-label={`Email ${CONTACT.email}`}
        >
          <ArrowUpRight className="font-extralight" size={18} />
        </a>
        <span className="text-3xl hidden sm:block">&middot;</span>
      </span>
      <span className={item}>
        Whatsapp
        <a
          target="_blank"
          href={CONTACT.whatsapp}
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <ArrowUpRight size={18} />
        </a>
        <span className="text-3xl hidden sm:block">&middot;</span>
      </span>
      <span className={item}>
        LinkedIn
        <a
          target="_blank"
          href={CONTACT.linkedin}
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <ArrowUpRight size={18} />
        </a>
      </span>
    </div>
  );
}
