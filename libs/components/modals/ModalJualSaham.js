// Modal.js
import React, {useState} from "react";
import { useRouter } from "next/navigation";
import ModalPasswordJual from "./ModalPasswordJual";

const ModalJualSaham = ({ item, onClose }) => {
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="fixed inset-0">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity">
          <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>
        &#8203;
        <div
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="bg-white flex  px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-[#4F4F4F] md:text-xl text-lg leading-7 font-bold">
              Konfirmasi Penjualan
            </h3>
          </div>
          <hr className="border border-[#E0E0E0] mx-6" />

          <h1 className="text-black font-bold md:text-base leading-7 px-6 pt-6">AJSA</h1>
          <h2 className="text-[#828282] font-semibold text-sm leading-6 px-6 ">PT Abadi Jaya</h2>
          <div className="flex justify-between px-6 pt-6">
            <p className="text-[#828282] text-sm font-semibold leading-6">
              Beli di Harga
            </p>
            <p className="text-black text-sm font-semibold">IDR 50,000</p>
          </div>
          <div className="flex justify-between px-6 pt-4">
            <p className="text-[#828282] text-sm font-semibold leading-6">
              Jumlah (Unit)
            </p>
            <p className="text-black text-sm font-semibold">50</p>
          </div>
          <div className="flex justify-between px-6 pt-4">
            <p className="text-[#828282] text-sm font-semibold leading-6">
              Harga Saham
            </p>
            <p className="text-black text-sm font-semibold">IDR 100,000</p>
          </div>
          <div className="flex justify-between px-6 pt-4">
            <p className="text-[#828282] text-sm font-semibold leading-6">
              Biaya Administrasi
            </p>
            <p className="text-[#EB5757] text-sm font-semibold"> - IDR 1,500</p>
          </div>
          <hr className="border border-[#E0E0E0] mx-6 mt-4" />
          <div className="flex justify-between px-6 pt-4">
            <p className="text-[#828282] text-sm font-semibold leading-6">
              Total
            </p>
            <p className="text-black text-sm font-semibold">IDR 50,000</p>
          </div>
          <div className="bg-[#FFEBAC] rounded-lg  mx-6 mt-6">
            <p className="py-4 text-sm leading-6 px-4 font-normal text-[#4F4F4F]">
              Pembayaran transaksi ini akan ditarik dari Saldo anda. Jika
              pembelian Anda berhasil saldo akan otomatis terpotong. Jika tidak,
              saldo akan dikembalikan ke wallet di jam penutupan hari ini.
            </p>
          </div>

          <div className=" px-4 gap-3 grid md:grid-cols-2 pt-8 pb-5 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
                onClick={openModal}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-lg px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Lanjutkan
            </button>
            <button
              onClick={onClose}
              type="button"
              className="w-full inline-flex justify-center px-4 py-2  text-base font-medium text-[#1E50AF]"
            >
              Batal
            </button>
          </div>
        </div>
      </div>
      {isModalOpen && <ModalPasswordJual  onClose={closeModal} />}

    </div>
  );
};

export default ModalJualSaham;
