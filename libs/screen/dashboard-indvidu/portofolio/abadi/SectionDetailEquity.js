import React from "react";

export default function SectionDetailEquity() {
  return (
    <section>
      <div className="bg-white shadow-400 mt-4 border md:rounded-lg pt-4 px-6">
        <h1 className="text-black font-semibold md:text-xl text-base leading-8">
          Riwayat Dividen
        </h1>
        <hr className="border border-[#F2F2F2] my-4" />
        <div className="border border-[#F2F2F2] mb-2 rounded p-3">
          <div className="flex justify-between">
            <h1 className="text-black text-sm font-semibold leading-6">
              Pembagian hasil
            </h1>
            <h1 className="text-[#828282] text-sm font-semibold leading-6">
              Pendapatan
            </h1>
          </div>
          <div className="flex justify-between">
            <h1 className="text-[#828282] text-sm font-normal leading-6">
              20/2/2021
            </h1>
            <h1 className="text-black text-sm font-normal leading-6">
              IDR 90.000
            </h1>
          </div>
        </div>
        <div className="border border-[#F2F2F2] mb-6 rounded p-3">
          <div className="flex justify-between">
            <h1 className="text-black text-sm font-semibold leading-6">
              Pembagian hasil
            </h1>
            <h1 className="text-[#828282] text-sm font-semibold leading-6">
              Pendapatan
            </h1>
          </div>
          <div className="flex justify-between">
            <h1 className="text-[#828282] text-sm font-normal leading-6">
              20/2/2021
            </h1>
            <h1 className="text-black text-sm font-normal leading-6">
              IDR 90.000
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
