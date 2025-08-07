// Import necessary dependencies
import Modal from "@/libs/components/modals/ModalJual";
import ModalWarningEquity from "@/libs/components/modals/ModalWarningEquity";
import IconUpload from "@/public/icon/IconUpload";
import Image from "next/image";
import { useState } from "react";

export function SectionInformationFull() {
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
   
      setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="hidden md:block ">
        <section className="bg-graysy-4 md:sticky top-32">
          <div className=" lg:pt-28 md:py-20">
            <div className="bg-white shadow rounded-md  border lg:mt-1 md:mt-6 text-lg py-4 md:px-8 md:py-8">
              <p className="text-[#4F4F4F] font-normal  leading-6 text-sm ">
                Atur Jumlah Unit yang Kamu Ingin Beli
              </p>
              <div className="flex  pt-3 ml-3 ">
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
                  className="w-1/3 border text-center rounded mx-4"
                />
                <button
                  onClick={handlePlusClick}
                  className="rounded-full border-2 px-2 py-2 border-[#1E50AF]"
                >
                  <img src="/icon/Plus.svg" alt="PlusIcon" />
                </button>
              </div>
              <p className="text-[#828282] text-sm font-normal leading-6 pt-3">
                *Minimum Pembelian 100 Unit
              </p>
              <div className="flex justify-between pt-6">
                <p className="text-[#828282] text-sm leading-6 font-normal">
                  Subtotal
                </p>
                <p className="text-[#4F4F4F] md:text-base leading-7 font-semibold">
                  IDR {calculateSubtotal().toLocaleString()}
                </p>
              </div>
              <div className="pt-6" onClick={openModal} disabled>
              <button 
                  className={`bg-[#1E50AF] text-white w-full py-2 rounded-md ${isModalOpen ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={isModalOpen}
                >
                  Penawaran Terpenuhi
                </button>
              </div>
              <div className="pt-6">
                <button className="border-[#1E50AF] border w-full  text-[#1E50AF] p-2 rounded-md md:text-lg text-base font-medium leading-7 flex items-center justify-center">
                  <IconUpload />  
                  <span className="pl-1">Proposal Bisnis</span>
                </button>
              </div>
              <div className="pt-6">
                <button className="border-[#1E50AF] border w-full  text-[#1E50AF] p-2 rounded-md md:text-lg text-base font-medium leading-7 flex items-center justify-center">
                  <IconUpload />
                  <span className="pl-1">Laporan Keuangan</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MOBILE CTA */}
      <section className="fixed bottom-0 left-0 w-screen z-40 md:hidden">
        <div className="bg-white shadow p-4 gap-4 items-center justify-center">
          {" "}
          {/* Increased padding for larger size */}
          <p>asasas</p>
          <button
            target="_blank"
            fullWidth
            icon={
              <Image
                alt="WA"
                className="lg:flex"
                src="/icons/whatsapp-2.svg"
                width={24} // Set the desired width
                height={24} // Set the desired height
              />
            }
            className="items-center rounded-md shadow md:text-sm lg:text-base flex flex-row-reverse"
            color="success"
            title="Minta Detail"
          />
        </div>
      </section>
    </>
  );
}
