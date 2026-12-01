import { LOCATION_LINE, SUMMARY } from "@/content/profile";
import { ContactLinks } from "./contact-links";

export function About() {
  return (
    <div
      id="about"
      className="relative min-h-dvh sm:h-dvh overflow-hidden bg-foreground pt-28 pb-56 sm:py-32 px-8 sm:px-[15%] flex flex-col justify-center"
    >
      <div id="about-text" className="flex flex-col gap-10 sm:gap-14">
        <p className="text-gray-400 text-lg md:text-2xl md:leading-relaxed text-left">
          {SUMMARY}
        </p>
      </div>
      <div
        id="about-contact"
        className="shrink-0 text-center absolute bottom-8 left-1/2 -translate-x-1/2 w-full px-8"
      >
        <p className="text-gray-500 text-lg font-extralight mb-1">
          {LOCATION_LINE}
        </p>
        <ContactLinks className="text-gray-400" />
      </div>
    </div>
  );
}
