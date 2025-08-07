import { Tab } from "@headlessui/react";
import DataDiriSection from "./DataDiriSection";
import AlamatSection from "./AlamatSection";
import BisnisSection from "./BisnisSection";
import BankSection from "./BankSection";

const MainSection = () => {
  const profile = {
    "Data Diri": <DataDiriSection />,
    "Alamat": <AlamatSection />,
    "Informasi Bisnis": <BisnisSection />,
    "Rekening Bank": <BankSection />,
  };
  return (
    <section>
      <div className="p-4 mt-6 w-10/12 space-y-4">
        <Tab.Group>
          <Tab.List className="flex justify-start p-4 space-x-10 bg-white rounded whitespace-nowrap overflow-x-auto">
            
            {Object.keys(profile).map((profiles) => (
              <Tab
                key={profiles}
                className={({ selected }) => (
                  "w-full  ",
                  selected
                    ? "text-[#1E50AF] text-sm md:text-lg font-semibold leading-5 underline underline-offset-8 p-2"
                    : "text-gray-400 text-sm md:text-lg font-semibold leading-5 p-2"
                )}
              >
                {profiles}  
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className={"mt-4"}>
          
            <Tab.Panel className="space-y-3">
              <DataDiriSection />
            </Tab.Panel>
            {/* <Tab.Panel className="space-y-3">
              <AlamatSection />
            </Tab.Panel> */}
            <Tab.Panel className="space-y-3">
              <BisnisSection />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <BankSection />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default MainSection;
