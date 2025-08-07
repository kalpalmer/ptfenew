import React, { useState } from "react";
import Link from "next/link";
import Modal from "../modals/ModalJual";

const CardJualSaham = ({ item }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isPlus = item.pot.includes("+");
  const isMinus = item.pot.includes("-");

  const textColorClass = isPlus
    ? "text-[#28AE60]"
    : isMinus
    ? "text-[#EB5758]"
    : "text-[#F2C94C]";

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className=" justify-center rounded-lg flex flex-col space-y-4">
      <div className="rounded-md p-4 border border-[#F2F2F2]">
        <p className="text-black font-semibold md:text-base leading-6 text-sm">
          {item.saham}
        </p>
        <div className="flex">
          {/* Portofolio 1 */}
          <div >
            <p className="text-[#828282] text-sm leading-6 font-normal">
              Market Value
            </p>
            <p className="text-black md:text-base text-sm leading-7 font-semibold">
              {item.value}
            </p>
          </div>

          {/* Portofolio 2 */}
          <div className="px-6  ml-4">
            <p className="text-[#828282] text-sm leading-6 font-normal">
              Pot G/L
            </p>

            <p
              className={`md:text-base text-sm leading-7 font-semibold ${textColorClass}`}
            >
              {item.pot}
            </p>
          </div>
        <p className="text-[#1E50AF] font-semibold md:text-sm text-xs leading-6 pt-2 ml-auto cursor-pointer">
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
      {isModalOpen && <Modal item={item} onClose={closeModal} />}
    </div>
  );
};

export default CardJualSaham;
