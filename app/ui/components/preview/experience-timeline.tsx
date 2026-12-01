import { EXPERIENCE } from "@/content/profile";
import { SectionHeading } from "./section-heading";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2 max-w-3xl list-disc pl-5 marker:text-gray-600">
      {items.map((b) => (
        <li key={b} className="text-gray-400 text-base sm:text-lg font-extralight">
          {b}
        </li>
      ))}
    </ul>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <p className="text-gray-600 text-sm font-extralight mt-3">
      {items.join(" · ")}
    </p>
  );
}

export function ExperienceTimeline() {
  return (
    <div
      id="experience"
      className="bg-foreground px-8 sm:px-[15%] py-24 sm:py-32"
    >
      <SectionHeading>Experience</SectionHeading>
      <ol id="experience-list" className="relative ml-1.5">
        {/* Drawn by GSAP (scaleY scrub) as the timeline scrolls through */}
        <span
          id="experience-rail"
          aria-hidden
          className="absolute inset-y-0 left-0 w-px bg-gray-600/40"
        />
        {EXPERIENCE.map((job) => (
          <li key={job.id} className="relative pl-8 sm:pl-12 pb-16 last:pb-0">
            <span
              data-timeline-dot
              aria-hidden
              className="absolute -left-[5px] top-2.5 h-2.5 w-2.5 rounded-full bg-gray-400"
            />
            <div data-timeline-content>
              <p className="text-gray-600 text-sm font-extralight tracking-wide">
                {job.dates} &middot; {job.location}
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mt-2">
                {job.title}
                <span className="text-gray-500 font-extralight">
                  {" "}
                  &middot; {job.company}
                </span>
              </h3>
              {job.context && (
                <p className="text-gray-500 text-lg font-extralight italic mt-3 max-w-3xl">
                  {job.context}
                </p>
              )}
              {job.stack && <Stack items={job.stack} />}
              {job.bullets && <Bullets items={job.bullets} />}
              {job.projects?.map((p) => (
                <div key={p.name} className="mt-8">
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-300">
                    {p.name}
                  </h4>
                  <Stack items={p.stack} />
                  <Bullets items={p.bullets} />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
