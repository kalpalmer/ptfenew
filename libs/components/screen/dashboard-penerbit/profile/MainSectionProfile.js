import { Tab } from "@headlessui/react";

import SectionBiodataPenerbit from "./SectionBiodataPenerbit";
import SectionPajakPenerbit from "./SectionPajakPenerbit";
import SectionPenanggungJawabPenerbit from "./SectionPenanggungJawab";
import SectionAsetPenerbit from "./SectionAsetPenerbit";
import SectionProfitPenerbit from "./SectionProfitPenerbit";
import SectionDokumenPenerbit from "./SectionDokumenPenerbit";
import SectionBankPenerbit from "./SectionBankPenerbit";

const MainSectionPenerbitProfile = () => {
  const profile = {
    Biodata: <SectionBiodataPenerbit />,
    Pajak: <SectionPajakPenerbit />,
    "Penanggung Jawab": <SectionPenanggungJawabPenerbit />,
    Aset: <SectionAsetPenerbit />,
    Profit: <SectionProfitPenerbit />,
    Dokumen: <SectionDokumenPenerbit />,
    Bank: <SectionBankPenerbit />,
  };
  return (
    <section>
      <div className="px-6 mt-12 rounded-lg mx-3 shadow-lg md:w-10/12 bg-white">
        <h1 className="text-[#4D4D4D] font-semibold text-xl leading-8 px-8 pt-6 pb-6">
          Profil Penerbit
        </h1>
        <Tab.Group>
          <Tab.List className="md:flex flex whitespace-nowrap  overflow-x-auto px-2 md:px-6 space-x-8 rounded">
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
              <SectionBiodataPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionPajakPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionPenanggungJawabPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionAsetPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionProfitPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionDokumenPenerbit />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionBankPenerbit />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default MainSectionPenerbitProfile;
