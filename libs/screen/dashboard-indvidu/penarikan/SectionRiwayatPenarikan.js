import CardRiwayatPenarikan from "libs/card/CardRiwayatPenarikan";
import { dataRiwayatPenarikan } from "libs/models";
import { useRouter } from "next/router";
import React, { useState } from "react";

export default function SectionRiwayatPenarikan() {
    const router = useRouter();
    const [showAll, setShowAll] = useState(false);
  
    const dataToShow = showAll ? dataRiwayatPenarikan : dataRiwayatPenarikan.slice(0, 3);
  
    const handleToggleShowAll = () => {
      setShowAll(!showAll);
    };
  return (
    <section>
      <div className=" bg-white shadow-400  mt-4 border md:rounded-lg">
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
          {dataRiwayatPenarikan.length > 3 && (
            <div className="pt-4 justify-center flex">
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
}
