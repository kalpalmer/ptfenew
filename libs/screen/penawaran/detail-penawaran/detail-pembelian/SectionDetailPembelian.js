import React, { useState } from "react";
import { ChevronDown } from "react-feather";

export default function SectionDetailPembelian() {
  const [seeMore, setSeeMore] = useState(false);

  return (
    <section>
      <div className="bg-white shadow-md border rounded-lg p-4 md:p-6 h-full">
        <h1 className="text-[#4D4D4D] text-base font-bold leading-6 mb-4">
          Detail Pembelian
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-[#4F4F4F] text-sm font-normal leading-6">
              Nama Saham
            </p>
            <p className="text-[#4F4F4F] font-bold text-sm leading-6">
              PT Abadi Jaya Sejahtera
            </p>
          </div>
          <div>
            <p className="text-[#4F4F4F] text-sm font-normal leading-6">
              Periode Dividen
            </p>
            <p className="text-[#4F4F4F] font-bold text-sm leading-6">6 Bulan</p>
          </div>
          <div>
            <p className="text-[#4F4F4F] text-sm font-normal leading-6">
              Jenis Investasi
            </p>
            <p className="text-[#4F4F4F] font-bold text-sm leading-6">Equity</p>
          </div>
        </div>

        <div className="mt-6">
          <div
            className="flex bg-[#F2F8FD] p-3 items-center justify-between cursor-pointer rounded-t-lg"
            onClick={() => {
              setSeeMore(!seeMore);
            }}
          >
            <p className="text-[#4D4D4D] text-sm font-bold leading-6">
              Detail Pembayaran
            </p>
            <ChevronDown
              className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                seeMore ? "rotate-180" : ""
              }`}
            />
          </div>
          {seeMore && (
            <div className="space-y-4 p-4 border border-t-0 rounded-b-lg">
              <div className="flex justify-between">
                <p className="text-[#828282] font-normal text-sm leading-6">
                  Harga Per Lembar
                </p>
                <p className="text-[#4F4F4F] text-base leading-7 font-semibold">
                  IDR 1.000
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] font-normal text-sm leading-6">
                  Total Unit yang Dibeli
                </p>
                <p className="text-[#4F4F4F] text-base leading-7 font-semibold">
                  100
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] font-normal text-sm leading-6">
                  Total Investasi
                </p>
                <p className="text-[#4F4F4F] text-base leading-7 font-semibold">
                  IDR 100.000
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] font-normal text-sm leading-6">
                  Biaya Admin
                </p>
                <p className="text-[#4F4F4F] text-base leading-7 font-semibold">
                  2.000
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-between items-center border-t pt-4 mt-6">
          <p className="text-[#4F4F4F] text-base font-normal leading-7">
            Total Pembayaran
          </p>
          <p className="text-[#4F4F4F] text-xl font-semibold leading-8">
            IDR 100.000.000
          </p>
        </div>
      </div>
    </section>
  );
}