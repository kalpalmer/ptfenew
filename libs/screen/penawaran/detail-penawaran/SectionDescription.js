import React from "react";

const LoadingBar = ({ percent }) => {
  return (
    <div className="relative pt-1">
      <div className="flex h-2 overflow-hidden text-xs bg-[#F2F2F2] rounded">
        <div
          style={{ width: `${percent}%` }}
          className="flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#1E50AF]"
        ></div>
      </div>
    </div>
  );
};
export default function SectionDescription() {
  return (
    <section className="bg-graysy-4">
      <div className="w-full h-full p-4">
        <p className="bg-[#1E50AF] text-white rounded-3xl font-normal text-sm inline-block px-3 py-1">
          Equity
        </p>
        <div className="mt-2">
          <p className="text-black text-xl md:text-2xl font-semibold leading-tight">
            PT Claster
          </p>
          <p className="text-[#828282] text-sm md:text-base font-semibold leading-tight">
            CMIH-OBG1-2021
          </p>
        </div>
        <div className="flex flex-col space-y-2 pt-4">
          <div className="flex justify-between items-center">
            <p className="text-[#EB5757] text-sm md:text-base font-semibold">
              1 Unit Tersisa
            </p>
            <p className="text-[#828282] font-bold text-xs md:text-sm">
              2 Tersisa
            </p>
          </div>
          <div>
            <LoadingBar percent={90} />
          </div>
          <div className="flex flex-row justify-between">
            <p className="text-[#4F4F4F] text-sm md:text-base font-normal">
              Terkumpul{" "}
              <span className="font-bold text-sm md:text-base">
                IDR 1.500.000
              </span>
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              90%
            </p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-[#828282] text-sm font-semibold">
            Total Penawaran
          </p>
          <p className="text-black text-base md:text-lg font-semibold">
            IDR 1.500.000,000
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-[#828282] text-sm font-semibold">
              Tenggat Waktu
            </p>
            <p className="text-black text-sm font-semibold">
              22 Desember 2001
            </p>
          </div>
          <div>
            <p className="text-[#828282] text-sm font-semibold">
              Jangka Waktu
            </p>
            <p className="text-black text-sm font-semibold">6 Bulan</p>
          </div>
          <div>
            <p className="text-[#828282] text-sm font-semibold">
              Minimal Investasi
            </p>
            <p className="text-black text-base font-semibold">
              100.000
            </p>
          </div>
          <div>
            <p className="text-[#828282] text-sm font-semibold">ROI</p>
            <p className="text-black text-base font-semibold">6%</p>
          </div>
        </div>
      </div>
    </section>
  );
}