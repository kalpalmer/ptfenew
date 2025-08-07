import { data } from "models";

const LeaderCard = ({ leader }) => (
  <div className="group bg-white border cursor-pointer text-center p-6 transition duration-300 rounded-lg hover:shadow-xl h-full flex flex-col justify-between">
    <div>
      <img
        src={leader.foto}
        alt={`Foto ${leader.nama}`}
        className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-gray-100"
      />
      <div className="mt-4">
        <h1 className="font-bold text-[#4F4F4F] text-lg">{leader.nama}</h1>
        <p className="text-sm text-[#828282] mt-1">{leader.jabatan}</p>
      </div>
    </div>
    <div className="mt-3">
      <a
        href={leader.linkedIn}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block opacity-70 group-hover:opacity-100 transition"
      >
        <img
          src="/icon/linkedin.svg"
          alt="LinkedIn Profile"
          className="w-6 h-6"
        />
      </a>
    </div>
  </div>
);

export function SectionLeader() {
  const founders = data.slice(2, 5);
  const others = data.slice(5, 7);

  return (
    <section id="section-ourleader">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-[#4F4F4F] text-2xl md:text-3xl font-semibold text-center">
          The Leader Behind Our Team
        </h1>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-[#1E50AF] text-center">
            Founder and Co-Founder
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-8 max-w-5xl mx-auto">
            {founders.map((leader, i) => (
              <LeaderCard key={i} leader={leader} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
            {others.map((leader, i) => (
              <LeaderCard key={i} leader={leader} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}