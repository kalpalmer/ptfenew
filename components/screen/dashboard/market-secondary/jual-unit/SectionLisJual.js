import CardJualSaham from "@/libs/components/card/CardJualSaham";
import CardLisSaham from "@/libs/components/card/CardLisSaham";
import CardRiwayatPembelian from "@/libs/components/card/CardRiwayatPembelian";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import jualUnitData from "/pages/market.json";

const SectionLisJual = () => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);
  const [visibleData, setVisibleData] = useState([]);
  const [jsonData, setJsonData] = useState(null);
  const menuRef = useRef(null);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  useEffect(() => {
    setJsonData(jualUnitData);
    setVisibleData(jualUnitData?.jual_unit?.slice(0, 4));
  }, []);
  useEffect(() => {
    if (showAll) {
      setVisibleData(jsonData?.jual_unit || []);
    } else {
      setVisibleData(jsonData?.jual_unit?.slice(0, 4) || []);
    }
  }, [showAll, jsonData]);

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-6 md:ml-6 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Jual Unit
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="md:px-6 px-6 rounded-lg pt-2 pb-6 space-y-4">
          {visibleData.map((item, index) => (
            <div key={index} className="mb-4">
              <CardJualSaham item={item} />
            </div>
          ))}
          {jsonData?.jual_unit?.length > 4 && (
            <div className="py-4 justify-center flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF]"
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

export default SectionLisJual;
