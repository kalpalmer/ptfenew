import CardDetailPembelian from "@/libs/components/card/CardDetailPembelian";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "react-feather";
import Link from "next/link";
const CardDetailPembelianSlug = ({
  transaksi,
  status,
  bank,
  totalUnit,
  totalInvestasi,
  href,
  biayaAdmin,
}) => {
  const [seeMore, setSeeMore] = useState(false);
  return (

    <section className="flex flex-col-reverse lg:w-4/12 md:flex-row lg:h-auto md:mt-12  rounded p-4 md:py-0 py-4 mt-8">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Detail Pembayaran
          </p>
        </div>
        <div className=" flex justify-between px-6">
          <p className="text-[#828282] text-sm leading-6 font-normal">
            Nomor Transaksi
          </p>
          <p className="text-[#828282] text-sm leading-6 font-normal">Status</p>
        </div>
        <div className="pb-6 flex justify-between px-6">
          <p className="text-[#828282] text-sm leading-6 pt-1 font-normal">
            {transaksi}
          </p>
          <p className="font-bold leading-6  text-sm pt-1 text-[#27AE60]">
            {status}
          </p>
        </div>
        <hr className="mx-6 pb-6 border-[#E0E0E0]" />
        <div className="ml-6 pb-6 ">
          <p className="text-[#828282] text-sm leading-6 font-normal">
            Pembayaran Menggunakan
          </p>
          <div className="flex pt-4">
            <img src="/icon/Cimb.svg" alt="Cimb-bank" className="w-24 pt-1" />
            <p className="font-normal leading-6  text-sm pt-3 text-black ml-2">
              {bank}
            </p>
          </div>
        </div>
        <hr className="mx-6 pb-6 border-[#E0E0E0]" />

        <div className="mx-7 pb-6 ">
          <div className="flex flex-col">
            <div>
              <div
                className="flex  py-2  items-center justify-between cursor-pointer"
                onClick={() => {
                  setSeeMore(!seeMore);
                }}
              >
                <p className="text-[#828282] text-sm leading-6 font-normal">
                  Detail Pembayaran
                </p>
                <ChevronDown
                  className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${seeMore ? "rotate-180" : ""
                    }`}
                  onClick={() => {
                    setSeeMore(!seeMore);
                  }}
                />
              </div>
              {seeMore && (
                <div className="space-y-4 pt-6">
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Total Unit yang Dibeli
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      {totalUnit}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Total Investasi
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      {totalInvestasi}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Biaya Admin
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      {biayaAdmin}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Jumlah yang Harus Dibayar
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      Rp 102,000
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="pt-4">
            <a href="/dashboard/purchase-history">
              <button
                className="bg-white border-[#1E50AF] border hover:bg-[#1E50AF] hover:text-white  md:w-full text-[#1E50AF] font-semibold py-2 px-6 rounded-lg  "
              >
                <span href="" className="leading-6 text-base font-medium">Kembali ke Riwayat Transaksi</span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardDetailPembelianSlug;
