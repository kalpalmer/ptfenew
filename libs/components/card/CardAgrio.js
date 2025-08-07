import React, { useEffect, useState } from "react";
import { ChevronDown, Clipboard } from "react-feather";
import ModalPembayaranManual from "../modals/ModalPembayaranManual";

const CardAgrio = ({
  transaksi,
  status,
  bank,
  totalUnit,
  totalInvestasi,
  biayaAdmin,
  time,
}) => {
  const [countdown, setCountdown] = useState("");
  const [seeMore, setSeeMore] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  const CopyText = ({ text }) => {
    const handleCopy = () => {
      navigator.clipboard.writeText(text);
    };
    return (
      <>
        <input type="text" value={text} readOnly hidden />
        <button
          onClick={handleCopy}
          className="flex text-base text-[#2948B9] gap-1 ml-1 items-center"
        >
          Salin{" "}
          <Clipboard className="w-5 h-5 text-[#2948B9] font-medium leading-5" />
        </button>
      </>
    );
  };
  let text = transaksi;

  return (
    <section className="flex flex-col-reverse lg:w-4/12 md:flex-row lg:h-auto md:mt-12 rounded p-4 md:py-0 py-4 mt-8">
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
          <p className="font-bold leading-6  text-sm pt-1 text-[#F2C94C]">
            {status}
          </p>
        </div>
        <hr className="mx-6 pb-6 border-[#E0E0E0]" />
        <div className="ml-6 pb-6 ">
          <p className="text-[#828282] text-center text-sm leading-6 font-normal">
            Selesaikan Pembayaran Dalam
          </p>
          <p className="text-[#EB5757] text-center text-base pt-1 leading-6 font-semibold">
            {time}
          </p>
          <div className="flex py-6">
            <img src="/icon/Cimb.svg" alt="Cimb-bank" className="w-24 pt-1" />
            <p className="font-normal leading-6  text-sm pt-3 text-[#828282] ml-2">
              {bank}
            </p>
          </div>
          <p className="text-[#828282] pt-6 text-sm leading-6 font-normal">
            Transfer ke Nomor Rekening
          </p>
          <div className="flex justify-between">
            <p className="text-[#4F4F4F] text-lg leading-7 font-semibold">
              {transaksi}
            </p>
            <div className="px-6 text-lg">
              <CopyText text={transaksi} />
            </div>
          </div>
        </div>
        <p className="text-[#4F4F4F] px-6 pt-4 pb-6  text-center text-sm leading-6 font-normal">
          CIMB Niaga Syariah A.N PROPERTREE INVESTA CENDIKIA CABANG MARGONDA
        </p>
        <hr className="mx-6 pb-6 border-[#E0E0E0]" />

        <div className="mx-7 pb-4 ">
          <div className="flex flex-col ">
            <div>
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => {
                  setSeeMore(!seeMore);
                }}
              >
                <p className="text-[#828282]   text-sm leading-6 font-normal">
                  Detail Pembayaran
                </p>
                <ChevronDown
                  className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${
                    seeMore ? "rotate-180" : ""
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
          <p className="bg-[#FEEAAD] mt-6 text-[#5B4E3E] text-center font-normal p-4 rounded-lg text-sm  ">
          Pastikan jumlah yang ditransfer sesuai sampai digit terakhir agar proses verifikasi tidak terhambat.
          </p>
          <p className="mt-6 text-[#333333] text-center font-normal p-4 rounded-lg text-sm  ">
          Transfer sebelum 24 Mei 2021 06:07 WIB atau transaksi kamu akan dibatalkan otomatis oleh sistem.
          </p>
          <div className="pt-6">
              <button className=" bg-[#1E50AF] border-[#1E50AF] md:w-full text-white font-semibold py-2 px-6 rounded-lg" onClick={openModal}>
                <span className="leading-6 text-base font-medium">
                  Unggah Bukti Pembayaran
                </span> 
              </button>
          </div>
          <div className="pt-6 pb-6">
            <a href="/dashboard/purchase-history">
              <button className="bg-white border-[#1E50AF] border  md:w-full text-[#1E50AF] font-semibold py-2 px-6 rounded-lg" >
                <span className="leading-6 text-base font-medium">
                  Cek Status Pembayaran
                </span>
              </button>
            </a>
          </div>
        </div>
        {isModalOpen && <ModalPembayaranManual onClose={closeModal} />}

      </div>
    </section>
  );
};

export default CardAgrio;
