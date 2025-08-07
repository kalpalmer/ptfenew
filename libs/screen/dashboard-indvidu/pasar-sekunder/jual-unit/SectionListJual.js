import CardJualSaham from "libs/components/card/CardJualSaham";
import { useRouter } from "next/router";
import React, { useState, useRef, useEffect } from "react";
import jualUnitData from "/resources/market.json";

export default function SectionListJual() {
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
    <sectio>
      <div className="bg-white shadow-400 mt-4 border md:rounded-lg">
        <div className=" flex flex-col space-y-4">
        <div className="md:px-6 px-3 md:pt-6 pt-3 md:pb-4 pb-2 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold md:text-xl text-lg leading-8">
            Jual Unit
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="md:px-6 px-3 rounded-lg pt-2 pb-6 space-y-4">
          {visibleData.map((item, index) => (
            <div key={index} className="mb-4">
              <CardJualSaham item={item} />
            </div>
          ))}
          {jsonData?.jual_unit?.length > 4 && (
            <div className="md:pt-4 hidden  justify-center md:flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF]"
              >
                {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
              </button>
            </div>
          )}
          {jsonData?.jual_unit?.length > 4 && (
            <div className="md:pt-4 md:hidden">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] w-full border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF]"
              >
                {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
              </button>
            </div>
          )}
        </div>
        </div>
      </div>
    </sectio>
  );
}
