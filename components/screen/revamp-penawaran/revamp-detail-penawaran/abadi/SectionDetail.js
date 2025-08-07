// import SectionDokumen from "./SectionDokumen";
import { Tab } from "@headlessui/react";
import SectionBisnis from "@/libs/components/screen/dashboard/profile/SectionBisnis";
import SectionCompany from "./SectionCompany";
import { SectionLocation } from "../cakrawala/SectionLocation";
import SectionDescription from "../cakrawala/SectionDeskripsi";


const SectionDeskripsiDetail = () => {
  const profile = {
    "Deskripsi": <SectionDescription />,
    "Tentang Perusahaan": <SectionCompany />,
    "Lokasi": <SectionLocation />,
    "Forum": <SectionBisnis />,
  };
  return (
    <section>
      <div className="max-w-[1040px] shadow-lg bg-white  rounded-lg grow gap-6 px-4 py-6  space-y-6">
        <Tab.Group>
          <Tab.List className="md:flex flex whitespace-nowrap overflow-x-auto pr-4 rounded">
            {Object.keys(profile).map((profiles) => (
              <Tab
                key={profiles}
                className={({ selected }) => (
                  "w-full  ",
                  selected
                    ? "text-[#1E50AF] text-sm md:text-base font-semibold leading-5 underline underline-offset-8 p-2"
                    : "text-gray-400 text-sm md:text-base font-semibold leading-5 p-2"
                )}
              >
                {profiles}  
              </Tab>  
            ))}
          </Tab.List>
          <Tab.Panels>
          
            <Tab.Panel className="space-y-3">
              <SectionDescription />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionCompany />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionLocation/>
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionBisnis />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              {/* <SectionBank /> */}
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default SectionDeskripsiDetail;
