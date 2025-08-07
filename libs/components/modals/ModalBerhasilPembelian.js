// Modal.js
import React from "react";
import { useRouter } from "next/navigation";

const ModalPembelianBerhasil = ({ item, onClose }) => {
  const router = useRouter();

  const navigateToPurchaseHistory = () => {
    router.push("/dashboard/purchase-history/roastkuy");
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
          <div className="bg-white flex justify-center px-4 ">
            <h3 className="text-[#4F4F4F] md:text-xl text-lg  pt-6 leading-7 font-bold">
              Berhasil
            </h3>
          </div>
          <div className="flex justify-center pt-4">
            <img src="/icon/IconBerhasil.svg" alt="IconBerhasil" />
          </div>
          <p className="text-black text-sm font-normal leading-6 text-center pt-4">
            Pendanaan yang Anda inginkan berhasil dibeli{" "}
          </p>
          <div className="px-4 gap-3 pt-8 pb-6 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
            onClick={navigateToPurchaseHistory}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-lg px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Lihat Status Pembelian
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPembelianBerhasil;
