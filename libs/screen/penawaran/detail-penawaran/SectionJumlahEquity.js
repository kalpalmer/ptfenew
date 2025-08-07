import IconUpload from "@assets/icon/IconUpload";
import React, { useState } from "react";

export default function SectionJumlahEquity() {
  const [quantity, setQuantity] = useState(100);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMinusClick = () => {
    if (quantity > 100) {
      setQuantity(quantity - 100);
    }
  };

  const handlePlusClick = () => {
    setQuantity(quantity + 100);
  };

  const calculateSubtotal = () => {
    return quantity * 1000;
  };

  const openModal = () => {
    if (calculateSubtotal() > 2000000) {
      setIsModalOpen(true);
    }
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <section>
      <div className="relative md:hidden w-full h-full mb-4 p-4 md:p-0 shadow-400 bg-white  rounded-lg ">
            <p className="text-[#4F4F4F] font-normal  leading-6 text-xs ">
              Atur Jumlah Unit yang Kamu Ingin Beli
            </p>
            <div className="flex justify-center pt-1 ml-3 ">
              <button
                className="rounded-full border-2 px-2  py-2 border-[#1E50AF] "
                onClick={handleMinusClick}
              >
                <img src="/icon/Minus.svg" alt="MinusIcon" />
              </button>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="  100"
                className=" border text-center rounded mx-2"
              />
              <button
                onClick={handlePlusClick}
                className="rounded-full border-2 px-2 py-2 border-[#1E50AF]"
              >
                <img src="/icon/Plus.svg" alt="PlusIcon" />
              </button>
            </div>
            <p className="text-[#828282] text-xs font-normal leading-6 pt-2">
              *Minimum Pembelian 100 Unit
            </p>
            <div className="flex justify-between pt-2">
              <p className="text-[#828282] text-sm leading-6 font-normal">
                Subtotal
              </p>
              <p className="text-[#4F4F4F] text-sm leading-7 font-semibold">
                IDR {calculateSubtotal().toLocaleString()}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">

            <div className="pt-2">
              <button className="border-[#1E50AF] border w-full  text-[#1E50AF] p-2 rounded-md text-sm font-medium leading-7 flex items-center justify-center">
                <IconUpload />
                <span className="pl-1">Proposal Bisnis</span>
              </button>
            </div>
            <div className="pt-2">
              <button className="border-[#1E50AF] border w-full  text-[#1E50AF] p-2 rounded-md text-sm font-medium leading-7 flex items-center justify-center">
                <IconUpload />
                <span className="pl-1">Laporan Keuangan</span>
              </button>
            </div>
            </div>

            <div className="pt-4" onClick={openModal}>
              <button className="bg-[#1E50AF] text-white w-full py-2 rounded-md">
                Beli
              </button>
            </div>
          </div>
          {isModalOpen && <ModalWarningEquity onClose={closeModal} />}
    </section>
  );
}
