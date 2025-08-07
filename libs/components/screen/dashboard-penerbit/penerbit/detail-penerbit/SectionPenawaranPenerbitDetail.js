import { useRouter } from "next/navigation";
import React from "react";
import { Tab } from "@headlessui/react";
import SectionPenawaranDetail from "./SectionPenawaranDetail";
import SectionLaporanKeuanganDetail from "./SectionLaporanKeuanganDetail";

const SectionPenawaranPenerbitDetail = () => {
  const penawaran = {
    "Detail Penawaran": <SectionPenawaranDetail />,
    "Laporan Keuangan": <SectionLaporanKeuanganDetail />,
    "Riwayat": <SectionPenawaranDetail />,

  };
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-8 md:mb-4 md:ml-8 rounded p-4 md:py-0 py-2">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className=" bg-white rounded">
        <Tab.Group>
          <Tab.List className="md:flex flex whitespace-nowrap  overflow-x-auto pt-6 px-2 md:px-6 space-x-8 rounded">
            {Object.keys(penawaran).map((penawaran) => (
              <Tab
                key={penawaran}
                className={({ selected }) => (
                  "w-full  ",
                  selected
                    ? "text-[#1E50AF] text-sm md:text-base font-semibold leading-5 underline underline-offset-8 p-2"
                    : "text-gray-400 text-sm md:text-base font-semibold leading-5 p-2"
                )}
              >
                {penawaran}  
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels>
          
            <Tab.Panel >
              <SectionPenawaranDetail />
            </Tab.Panel>
            <Tab.Panel >
              <SectionLaporanKeuanganDetail />
            </Tab.Panel>
    
          </Tab.Panels>
        </Tab.Group>
        </div>
      </div>
    </section>
  );
};

export default SectionPenawaranPenerbitDetail;
