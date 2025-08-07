import { Tab } from "@headlessui/react";
import KebijakanPrivasi from "./KebijakanPrivasi";


const SectionKebijakan = () => {
  const profile = {
    "Kebijakan Privasi": <KebijakanPrivasi />,

  };

  return (
    <section>
      <div className="max-w-7xl mx-auto md:pt-20 pt-6 px-2">
        {/* Bagian header gambar dan teks */}
        <div className="flex items-center space-x-4">
          <img
            src="/illustration/kebijakan-privasi.svg"
            alt="Kebijakan Privasi Icon"
            // className="w-10 h-10 md:w-14 md:h-14"
          />
          <h1 className="text-black md:text-xl text-base font-bold leading-8">
            Kebijakan Privasi
          </h1>
        </div>

        {/* Tab Group */}
        <Tab.Group>
          <Tab.List className="flex justify-start pt-3 space-x-4 bg-white rounded-md overflow-x-auto">
            {Object.keys(profile).map((profiles) => (
              <Tab
                key={profiles}
                className={({ selected }) =>
                  selected
                    ? "bg-[#1E50AF] text-white py-2 px-4 rounded-md"
                    : "bg-gray-200 text-black py-2 px-4 rounded-md hover:bg-gray-300"
                }
              >
                {profiles}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-4">
            {Object.entries(profile).map(([key, content]) => (
              <Tab.Panel key={key} className="space-y-3">
                {content}
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
        <div></div>
      </div>
    </section>
  );
};

export default SectionKebijakan;
