import React, { useState } from "react";
import Link from "next/link";
import ModalPesan from "../modals/ModalPesan";

const CardPesanSaham = ({ item }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className=" justify-center rounded-lg flex flex-col space-y-4">
      <div className="rounded-md p-4 border border-[#F2F2F2]">
        <div className="grid md:grid-cols-5 grid-cols-2">
          <div className="md:pt-4 pt-2">
            <p className="text-[#828282] leading-6 font-normal md:text-sm text-xs">
              Kode Saham
            </p>
            <p className="text-black md:text-base text-sm leading-6 font-semibold ">
              {item.kode}
            </p>
          </div>
          <div className="md:pt-4 pt-2">
            <p className="text-[#828282] leading-6 font-normal md:text-sm text-xs">
              Total
            </p>
            <p className="text-black md:text-base text-sm leading-6 font-semibold ">
              IDR {item.total}
            </p>
          </div>
          <div className="md:pt-4 pt-2">
            <p className="text-[#828282] leading-6 font-normal md:text-sm text-xs">Tipe</p>
            <p
              className={`${item?.tipe === "Beli"
                ? " text-[#EB5758]"
                : item?.tipe === "Jual"
                  ? "text-[#27AE60] "
                  : ""
                }  md:text-base text-sm leading-6 font-semibold `}
            >
              {item.tipe}
            </p>

          </div>
          <div className="md:pt-4 pt-2">
            <p className="text-[#828282] leading-6 font-normal md:text-sm text-xs">
              Status
            </p>
            <p
              className={`${item?.status === "Open"
                ? "bg-[#1E50AF] text-white"
                : item?.status === "Fully Matched"
                  ? "text-white bg-[#27AE60]"
                  : ""
                } inline-block bg-[#1E50AF] p-1 md:text-sm text-xs text-white rounded-md`}
            >
              {item.status}
            </p>
        </div>
          <div className="md:flex hidden justify-end ml-auto pt-6">
            <p className="text-[#1E50AF] font-semibold text-sm leading-6 cursor-pointer">
              <a onClick={openModal}>Lihat Detail {">"}</a>
            </p>
          </div>
          </div>
          <div className="flex md:hidden justify-end ml-auto pt-3">
            <p className="text-[#1E50AF] font-semibold text-sm leading-6 cursor-pointer">
              <a onClick={openModal}>Lihat Detail {">"}</a>
            </p>
          </div>

        <div className="flex justify-between">
          <p className="text-[#828282] leading-6 text-sm font-normal pt-1">
            {item.date}
          </p>

          <p className="text-black text-sm font-semibold leading-6 ">
            {item.nominal}
          </p>
        </div>
      </div>
      {isModalOpen && <ModalPesan item={item} onClose={closeModal} />}
    </div>
  );
};

export default CardPesanSaham;
