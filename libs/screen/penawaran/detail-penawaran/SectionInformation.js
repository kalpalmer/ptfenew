import IconUpload from "@assets/icon/IconUpload";
import React, { useState } from "react";
import ModalWarningEquity from "libs/components/modals/ModalWarningEquity";
import { useRouter } from "next/router";

export default function SectionInformation() {
  const [quantity, setQuantity] = useState(100);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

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

  const handleBeliClick = () => {
    if (calculateSubtotal() > 2000000) {
      setIsModalOpen(true);
    } else {
      router.push("/penawaran/pt-claster/detail-pembelian");
    }
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <section className="w-full">
      <div className="relative bg-white shadow-md rounded-lg p-4">
        <div>
          <h1 className="text-[#4F4F4F] text-sm font-normal leading-6">
            Atur jumlah unit yang kamu ingin beli
          </h1>
          <div className="flex items-center justify-center pt-3">
            <button
              className="rounded-full border p-2 border-[#1E50AF] disabled:opacity-50"
              onClick={handleMinusClick}
              disabled={quantity <= 100}
            >
              <img src="/icon/Minus.svg" alt="MinusIcon" />
            </button>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              placeholder="100"
              className="w-24 border text-center rounded mx-2 p-1"
            />
            <button
              onClick={handlePlusClick}
              className="rounded-full border p-2 border-[#1E50AF]"
            >
              <img src="/icon/Plus.svg" alt="PlusIcon" />
            </button>
          </div>
          <p className="text-[#828282] text-xs font-normal text-center leading-6 pt-3">
            *Minimum Pembelian 100 Unit
          </p>
          <div className="flex justify-between pt-6">
            <p className="text-[#828282] text-sm leading-6 font-normal">
              Subtotal
            </p>
            <p className="text-[#4F4F4F] md:text-base text-sm leading-7 font-semibold">
              IDR {calculateSubtotal().toLocaleString()}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <button className="border-[#1E50AF] border w-full text-[#1E50AF] p-2 rounded-md text-xs sm:text-sm font-medium leading-7 flex items-center justify-center gap-2">
              <IconUpload />
              <span>Proposal Bisnis</span>
            </button>
            <button className="border-[#1E50AF] border w-full text-[#1E50AF] p-2 rounded-md text-xs sm:text-sm font-medium leading-7 flex items-center justify-center gap-2">
              <IconUpload />
              <span>Laporan Keuangan</span>
            </button>
          </div>
          <div className="pt-3" onClick={handleBeliClick}>
            <button className="bg-[#1E50AF] text-white w-full py-2.5 rounded-md font-semibold hover:bg-opacity-90 transition-colors">
              Beli
            </button>
          </div>
        </div>
      </div>
      {isModalOpen && <ModalWarningEquity onClose={closeModal} />}
    </section>
  );
}