import CardPendanaan from 'libs/components/card/CardPendanaan'
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import marketSecondary from "/resources/marketSecondary.json";


export default function SectionListPenawaran() {
    const router = useRouter();
    const [showAll, setShowAll] = useState(false);
    const [visibleData, setVisibleData] = useState([]);
    const [jsonData, setJsonData] = useState(null);
  
    const handleToggleShowAll = () => {
      setShowAll(!showAll);
    };
  
    useEffect(() => {
      setJsonData(marketSecondary);
      setVisibleData(marketSecondary?.jual_unit?.slice(0, 8));
    }, []);
  
    useEffect(() => {
      if (showAll) {
        setVisibleData(jsonData?.jual_unit || []);
      } else {
        setVisibleData(jsonData?.jual_unit?.slice(0, 8) || []);
      }
    }, [showAll, jsonData]);
  return (
    <section className="mx-auto max-w-7xl  px-4 relative">
 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-10 md:my-12">
        {visibleData?.map((item, index) => (
          <CardPendanaan key={index} item={item} />
        ))}
      </div>
      {jsonData?.jual_unit?.length > 8 && (
        <div className="pb-6 justify-center flex">
          <button
            onClick={handleToggleShowAll}
            className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF]"
          >
            {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
          </button>
        </div>
      )}
    </section>
  )
}
