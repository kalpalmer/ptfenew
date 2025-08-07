import ArrowAbove from "@assets/icon/AboveArrow";
import React from "react";

export default function SectionDetailName() {
  return (
    <section>
      <div className="bg-white shadow-400 md:mt-8 mt-14 border md:rounded-lg pt-4 px-6">
        <div className="flex justify-between items-center">
          <h1 className="text-black font-semibold md:text-xl text-base leading-8">
            PT Cakrawala Mega
          </h1>
          <h1 className="text-[#4F4F4F] text-sm font-normal leading-6">
            Return
          </h1>
        </div>
        <div className="flex justify-between items-center mt-1">
          <h1 className="text-[#828282] md:text-base font-semibold leading-7">
            CMIH-OBG1-2021
          </h1>
          <h1 className="text-[#27AE60] text-base font-normal inline-flex items-center leading-7">
            <ArrowAbove />
            5%
          </h1>
        </div>
        <div className="mt-3 mb-4">
          <div className="flex">
            <h1 className="text-[#4F4F4F] text-sm font-normal leading-6 pr-8">
              Nilai Portofolio
            </h1>
            <h1 className="text-[#4F4F4F] text-sm font-normal leading-6">
              Pendapatan
            </h1>
          </div>
          <div className="flex">
            <h1 className="text-[#4F4F4F] text-base font-normal leading-6 pr-6">
              IDR <span className="text-[#1E50AF]">1.500.000</span>
            </h1>
            <h1 className="text-[#4F4F4F] text-base font-normal leading-6 pr-6">
              IDR <span className="text-[#1E50AF]">90.000</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
