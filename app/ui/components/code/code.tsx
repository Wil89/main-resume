import Image from "next/image";
import { Courier_Prime } from "next/font/google";
import { Experience } from "./experience";
import {
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  HEADLINE,
  LANGUAGES,
  LOCATION,
  SKILL_GROUPS,
  SUMMARY,
  WORK_MODE,
  AVAILABILITY,
} from "@/content/profile";
import { Education } from "./education";

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export function Code() {
  return (
    <div
      className={`${courierPrime.className} antialiased flex flex-col sm:flex-row h-full`}
    >
      {/* Left panel — never scrolls, image stays pinned */}
      <div className="w-full sm:w-[20%] shrink-0 flex flex-col items-center pt-28 sm:pt-48 px-8 sm:px-6 lg:px-8">
        {/* Sized by the panel (20% of the viewport), capped at 280px, so it
            never overflows when the window is narrowed (e.g. vertical tabs). */}
        <div className="relative w-[150px] sm:w-full sm:max-w-[280px] aspect-square">
          <Image
            src="/profile-rounded.png"
            alt="Profile Image"
            fill
            sizes="(min-width: 640px) 280px, 150px"
          />
        </div>
      </div>

      {/* Right panel — scrolls independently, scrollbar hidden.
          id="code-scroll" marks it as the only scrollable area of the overlay
          (the page.tsx wheel/touch blocker lets its events through), and
          overscroll-contain stops boundary scrolls from chaining to the page. */}
      <div
        id="code-scroll"
        className="flex-1 overflow-y-scroll overscroll-contain pt-12 sm:pt-48 pb-20 pr-6 sm:pr-20 pl-6 [&::-webkit-scrollbar]:hidden mask-t-from-90% mask-t-to-100%"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex flex-col justify-start">
          <h2 className="text-neon-blue text-lg sm:text-xl font-bold">
            {HEADLINE}
          </h2>
          <ul className="border-l border-gray-400 pl-4 pr-0 mr-0 sm:pr-10 sm:pl-10 ml-2 sm:mx-4 my-4">
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {LOCATION}
            </li>
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {WORK_MODE}
            </li>
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {AVAILABILITY}
            </li>
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {CONTACT.phone}
            </li>
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {CONTACT.email}
            </li>
            <li className="text-neon-green text-lg sm:text-xl font-bold">
              {CONTACT.linkedinLabel}
            </li>
          </ul>
          <h2 className="text-neon-yellow text-lg sm:text-xl font-bold">
            Professional Summary
          </h2>
          <p className="text-lg sm:text-xl text-neon-blue font-bold border-l border-gray-400 py-2 pl-4 pr-0 ml-2 mr-0 sm:px-10 sm:mx-4 my-4">
            {SUMMARY}
          </p>
          <h2 className="text-neon-yellow text-lg sm:text-xl font-bold">
            Technical Skills
          </h2>
          <ul className="border-l border-gray-400 py-2 pl-4 pr-0 mr-0 sm:px-10 ml-2 sm:mx-4 my-4">
            {SKILL_GROUPS.map((group) => (
              <li
                key={group.id}
                className="text-neon-blue text-lg sm:text-xl font-bold"
              >
                <span className="text-neon-purple">{group.label}:</span>{" "}
                {group.skills.join(", ")}
              </li>
            ))}
          </ul>
          <h2 className="text-neon-yellow text-lg sm:text-xl font-bold">
            Professional Experience
          </h2>
          <div className="border-l border-gray-400 py-2 pl-4 pr-0 ml-2 mr-0 sm:px-10 sm:mx-4 my-2">
            {EXPERIENCE.map((e) => (
              <Experience key={e.id} {...e} />
            ))}
          </div>
          <h2 className="text-neon-yellow text-lg sm:text-xl font-bold">
            Education
          </h2>
          <div className="border-l border-gray-400 py-2 pl-4 pr-0 ml-2 mr-0 sm:px-10 sm:mx-4 my-2">
            {EDUCATION.map((e) => (
              <Education key={e.id} {...e} />
            ))}
          </div>
          <h2 className="text-neon-yellow text-lg sm:text-xl font-bold">
            Languages
          </h2>
          <div className="border-l border-gray-400 py-2 pl-4 pr-0 ml-2 mr-0 sm:px-10 sm:mx-4 my-2">
            {LANGUAGES.map((l) => (
              <p
                key={l.id}
                className="text-neon-blue text-lg sm:text-xl font-bold"
              >
                {l.name} &nbsp;&middot;&nbsp;{" "}
                <span className="text-neon-green">{l.level}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
