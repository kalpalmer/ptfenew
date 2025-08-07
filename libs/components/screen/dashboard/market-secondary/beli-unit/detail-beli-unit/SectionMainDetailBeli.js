import { Tab } from "@headlessui/react";
import SectionProfileBuyUnit from "./SectionProfile";
import SectionOrderBook from "./SectionOrderBook";
import SectionFinancial from "./SectionFinancial";
import SectionFundamental from "./SectionFundamental";

const SectionMainDetailBeli = () => {
  const profile = {
    "Profil": <SectionProfileBuyUnit />,
    "Order Buku": <SectionOrderBook/>,
    "Laporan Keuangan": <SectionFinancial />,
    "Fundamental": <SectionFundamental />,
  };
  return (
    <section>
      <div className="mt-6">
        <Tab.Group>
          <Tab.List className="md:flex flex whitespace-nowrap  overflow-x-auto px-2 md:px-6 space-x-4">
            {Object.keys(profile).map((profiles) => (
              <Tab
                key={profiles}
                className={({ selected }) => (
                  "w-full  ",
                  selected
                    ? "text-[#1E50AF] text-base   font-semibold leading-5 underline underline-offset-8 p-2"
                    : "text-gray-400 text-sm md:text-base font-semibold leading-5 p-2"
                )}
              >
                {profiles}  
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels>
          
            <Tab.Panel className="space-y-3">
              <SectionProfileBuyUnit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionOrderBook />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionFinancial/>
                    
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionFundamental />
            </Tab.Panel>
      
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default SectionMainDetailBeli;
