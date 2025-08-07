import CardRiwayatPenarikan from "@/libs/components/card/CardRiwayatPenarikan";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const data = [
  {
    date: "20/2/2021",
    nominal: "100,000",
    status: "Berhasil",
  },
  {
    date: "28/11/2022",
    nominal: "1,000,000",
    status: "Pending",
  },
  {
    date: "30/12/2023",
    nominal: "100,000",
    status: "Dibatalkan",
  },
  {
    date: "30/12/2023",
    nominal: "100,000",
    status: "Dibatalkan",
  },
];

const SectionRiwayatPenarikan = () => {

  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 3);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-6 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Riwayat Penarikan
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="md:px-6 px-6 rounded-lg pt-2 pb-6 space-y-4">
          {dataToShow.map((item, index) => (
            <div key={index} className="mb-4">
              <CardRiwayatPenarikan item={item} />
            </div>
          ))}
          {data.length > 3 && (
            <div className="py-4 justify-center flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#4072D6]"
              >
                {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SectionRiwayatPenarikan;
