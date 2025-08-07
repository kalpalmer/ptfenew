import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import marketSecondary from "/resources/marketSecondary.json";
import CardPendanaan from "libs/components/card/CardPendanaan";

const SectionListPenawaran = () => {
  const router = useRouter();
  const [visibleData, setVisibleData] = useState([]);

  useEffect(() => {
    setVisibleData(marketSecondary?.jual_unit?.slice(0, 4) || []);
  }, []);

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h1 className="text-[#333333] text-center text-2xl md:text-3xl font-semibold leading-tight">
          Pilih Penawaran
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 my-8">
          {visibleData?.map((item, index) => (
            <CardPendanaan key={index} item={item} />
          ))}
        </div>
        <div className="flex justify-center">
          <a href="/penawaran" target="_blank" rel="noopener noreferrer">
            <button className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold px-6 py-2.5 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF] transition-colors duration-200">
              Lihat Lainnya
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SectionListPenawaran;
