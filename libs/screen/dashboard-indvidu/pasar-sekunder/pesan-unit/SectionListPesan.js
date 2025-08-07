import CardPesanSaham from "libs/components/card/CardPesanSaham";
import { dataPesan } from "models";
import { useRouter } from "next/router";
import React, { useState } from "react";

export default function SectionListPesan() {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? dataPesan : dataPesan.slice(0, 4);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  return (
    <section className="pt-8">
      <div className="bg-white shadow-400 border md:rounded-lg">
        <div className="md:px-6 px-3 md:pt-6 pt-3 md:pb-4 pb-2 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold md:text-xl text-lg leading-8">
            Pesan Unit
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="md:px-6 px-3 rounded-lg pt-2 pb-8 space-y-4">
          {dataToShow.map((item, index) => (
            <div key={index} className="">
              <CardPesanSaham item={item} />
            </div>
          ))}
          {dataPesan.length > 4 && (
            <div className="py-4 justify-center flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3   text-[#4072D6]"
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
