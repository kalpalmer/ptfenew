import IconUrutkan from "@assets/icon/IconUrutkan";
import React, { useEffect, useRef, useState } from "react";
import marketData from '/resources/market.json';
import { useRouter } from "next/router";
import CardRiwayatPembelian from "libs/components/card/CardRiwayatPembelian";

export default function SectionListBeli() {
    const router = useRouter();
    const [showAll, setShowAll] = useState(false);
    const [jsonData, setJsonData] = useState(null); 
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const [visibleData, setVisibleData] = useState([]);
    const handleButtonClick = () => {
      setIsOpen(!isOpen);
    };
    const handleToggleShowAll = () => {
      setShowAll(!showAll);
    };
  
    useEffect(() => {
      setJsonData(marketData); 
      setVisibleData(marketData?.beli_unit?.slice(0, 4))
      const handleOutsideClick = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      };
  
      document.addEventListener("mousedown", handleOutsideClick);
  
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
      };
    }, []);
  
    useEffect(() => {
      if (showAll) {
        setVisibleData(jsonData?.beli_unit || []);
      } else {
        setVisibleData(jsonData?.beli_unit?.slice(0, 4) || []);
      }
    }, [showAll, jsonData]);
  return (
    <section>
      <div className="bg-white shadow-400 mt-4 border md:rounded-lg">
        <div className="p-4 flex flex-col space-y-4">
        <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Lis Saham
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="relative justify-end pr-6 pb-4 flex ">
          <button
            onClick={handleButtonClick}
            className="border-[#1E50AF] border text-[#1E50AF] p-2 rounded-md md:text-lg text-babase font-medium leading-7 flex items-center"
          >
            <span className="pr-2">Urutkan</span>
            <IconUrutkan className="mr-2 h-5 w-5" />
          </button>

          {isOpen && (
            <div
              ref={menuRef}
              className="absolute justify-end mt-12 z-20 pr-2 p-2 w-64 bg-white border rounded-md shadow-lg"
            >
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling lama
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling lama
              </p>
            </div>
          )}
        </div>
        <div className="md:px-6 px-6 rounded-lg pt-2 pb-6 space-y-4">
        {visibleData.map((item, index) => (
            <div key={index} className="mb-4">
              <CardRiwayatPembelian item={item} />
            </div>
          ))}
         {jsonData?.beli_unit?.length > 4 && (
            <div className="py-4 justify-center flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-blue-600 hover:text-white text-[#4072D6]"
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
