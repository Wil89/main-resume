import type { Role } from "@/content/profile";

const text = "text-neon-blue text-lg sm:text-xl font-bold";
const rail =
  "border-l border-gray-400 py-2 pl-4 pr-0 sm:px-10 ml-2 mr-0 sm:mx-4 my-2 mb-0 pb-0";

function Stack({ items }: { items: string[] }) {
  return (
    <p className="text-neon-green text-lg sm:text-xl font-bold mb-4">
      Stack: {items.join(" · ")}
    </p>
  );
}

function Bullets({ items }: { items: string[] }) {
  return items.map((b) => (
    <p key={b} className={`${text} mb-4`}>
      {b}
    </p>
  ));
}

export function Experience({
  title,
  company,
  location,
  dates,
  context,
  stack,
  bullets,
  projects,
}: Role) {
  return (
    <div className="flex flex-col justify-start pb-4">
      <h2 className="text-neon-pink text-lg sm:text-xl font-bold">
        {title}
        <span>&nbsp;&middot;&nbsp;{company}</span>
        <span>&nbsp;&middot;&nbsp;{location}</span>
      </h2>
      <div className="border-none sm:border-l sm:border-gray-400 py-2 pl-4 pr-0 sm:px-10 mx-0 sm:mx-2 my-4 mb-0 pb-0">
        <p className={text}>&nbsp;&middot;&nbsp; {dates}</p>
        <div className={rail}>
          {context && <p className={`${text} italic mb-4`}>{context}</p>}
          {stack && <Stack items={stack} />}
          {bullets && <Bullets items={bullets} />}
          {projects?.map((p) => (
            <div key={p.name} className="mb-2">
              <p className="text-neon-purple text-lg sm:text-xl font-bold mb-2">
                {p.name}
              </p>
              <Stack items={p.stack} />
              <Bullets items={p.bullets} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
