import ArrowAbove from "@assets/icon/AboveArrow";
import IconUpload from "@assets/icon/IconUpload";
import React from "react";

export default function SectionNameEquity() {
  return (
    <section>
      <div className="bg-white shadow-400 md:mt-8 mt-14 border md:rounded-lg pt-4 px-6">
        <div className="flex justify-between items-center">
          <h1 className="text-black font-semibold md:text-xl text-base leading-8">
            PT Abadi
          </h1>
          <h1 className="text-[#4F4F4F] text-sm font-normal leading-6">
            Return
          </h1>
        </div>
        <div className="flex justify-between items-center mt-1">
          <h1 className="text-[#828282] md:text-base font-semibold leading-7">
            PRPT
          </h1>
          <h1 className="text-[#27AE60] text-base font-normal inline-flex items-center leading-7">
            <ArrowAbove />
            0.5%
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-4 gap-2 md:my-4 my-3">
          <div className="border border-[#E0E0E0] rounded p-4">
            <h1 className="text-[#828282] text-sm font-normal leading-6">
              Nilai Portofolio
            </h1>
            <p className="text-[#828282] text-base font-normal leading-6">
              IDR <span className="text-black">1.500.000</span>
            </p>
          </div>
          <div className="border border-[#E0E0E0] rounded p-4">
            <h1 className="text-[#828282] text-sm font-normal leading-6">
              Total Dividen
            </h1>
            <p className="text-[#828282] text-base font-normal leading-6">
              IDR <span className="text-black">4,500</span>
            </p>
          </div>
          <div className="border border-[#E0E0E0] rounded p-4">
            <h1 className="text-[#828282] text-sm font-normal leading-6">
              Total Unit
            </h1>
            <p className="text-black text-base font-normal leading-6">
              150 Unit
            </p>
          </div>
        </div>
        <div className="md:flex hidden md:justify-end mb-4 mr-auto">
        <button className="border border-[#1E50AF] rounded-md p-2">
          <h1 className="text-[#1E50AF] inline-flex ">
            <IconUpload />
            <span className="ml-2">Laporan Keuangan</span>
          </h1>
        </button>
      </div>
        <div className="md:hidden mb-4">
        <button className="border w-full border-[#1E50AF] rounded-md p-2">
          <h1 className="text-[#1E50AF] inline-flex ">
            <IconUpload />
            <span className="ml-2">Laporan Keuangan</span>
          </h1>
        </button>
      </div>
      </div>
    </section>
  );
}
