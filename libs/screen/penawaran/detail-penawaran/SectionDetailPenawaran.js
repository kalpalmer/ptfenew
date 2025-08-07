import React from "react";
import { Tab } from "@headlessui/react";
import SectionDescriptionEquity from "./SectionDescriptionEquity";

export default function SectionDetailPenawaran() {
  const detailPenawaran = {
    Deskripsi: <SectionDescriptionEquity />,
    "Tentang Perusahaan": <SectionDescriptionEquity />,
    Lokasi: <SectionDescriptionEquity />,
    Simulasi: <SectionDescriptionEquity />,
    "Progress Proyek": <SectionDescriptionEquity />,
    Forum: <SectionDescriptionEquity />,
  };
  return (
    <section className="bg-white mt-6 rounded-lg shadow-md">
      <div className="w-full h-full p-4">
        <Tab.Group>
          <Tab.List className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide">
            {Object.keys(detailPenawaran).map((tabName) => (
              <Tab
                key={tabName}
                className={({ selected }) =>
                  `w-full text-sm md:text-base font-semibold whitespace-nowrap px-4 py-3 focus:outline-none transition-colors duration-200 ${
                    selected
                      ? "text-[#1E50AF] border-b-2 border-[#1E50AF]"
                      : "text-gray-500 hover:text-gray-700"
                  }`
                }
              >
                {tabName}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-4">
            {Object.values(detailPenawaran).map((content, index) => (
              <Tab.Panel key={index}>
                {content}
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
}