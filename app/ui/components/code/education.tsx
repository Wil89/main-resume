export interface EducationProps {
  title: string;
  location: string;
  centerName: string;
  dates: string;
}

export function Education({
  title,
  location,
  centerName,
  dates,
}: EducationProps) {
  return (
    <div className="flex flex-col justify-start pb-4">
      <h2 className="text-lg sm:text-xl text-neon-blue font-bold">
        {title}
      </h2>

      <div className="border-l border-gray-400 py-2 pl-4 pr-0 ml-2 mr-0 sm:px-10 sm:mx-4 my-2 mb-0 pb-0">
        <p className="text-lg sm:text-xl text-neon-blue font-bold mb-2">
          {centerName}, {location} &nbsp;&middot;&nbsp; {dates}
        </p>
      </div>
    </div>
  );
}
