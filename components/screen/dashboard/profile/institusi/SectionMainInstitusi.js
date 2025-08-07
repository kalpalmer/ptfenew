import { Tab } from "@headlessui/react";


import SectionDataPerusaaan from "libs/components/screen/dashboard/profile/institusi/SectionDataPerusahaan";
import SectionAlamatPerusahaan from "libs/components/screen/dashboard/profile/institusi/SectionAlamatInstitusi";
import SectionDokumenPerusahaan from "libs/components/screen/dashboard/profile/institusi/SectionDokumenPerusahaan";
import SectionAsetProfit from "libs/components/screen/dashboard/profile/institusi/SectionAsetProfit";
import SectionDataDirektur from "libs/components/screen/dashboard/profile/institusi/SectionDataDirektur";

const MainSectionInstitusiProfile = () => {
  const profile = {
    "Data Perusahaan": <SectionDataPerusaaan />,
    "Alamat Perusahaan": <SectionAlamatPerusahaan />,
    "Dokumen Perusahaan": <SectionDokumenPerusahaan />,
    "Data Direktur": <SectionDataDirektur />,
    "Aset dan Profit": <SectionAsetProfit />,
  };
  return (
    <section>
      <div className="px-6 mt-12 rounded-lg mx-3 shadow-lg md:w-10/12 bg-white">
        <h1 className="text-[#4D4D4D] font-semibold text-xl leading-8 px-8 pt-6 pb-6">
          Profil Institusi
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
              <SectionDataPerusaaan />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionAlamatPerusahaan />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionDokumenPerusahaan />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionDataDirektur />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionAsetProfit />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default MainSectionInstitusiProfile;
