// Modal.js
import SuccessIcon from "@/public/icon/Success";
import React from "react";
import { useRouter } from "next/navigation";

const ModalPembatalan = ({ item, onClose }) => {
  const router = useRouter();

  const navigateToLogin = () => {
    router.push("/dashboard/purchase-history");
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
          <div className="bg-white flex justify-center px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-[#4F4F4F] md:text-xl text-lg leading-7 font-bold">
              Anda yakin ingin membatalkan pembelian?
            </h3>
          </div>

          <p className="text-[#4F4F4F] text-center font-normal px-6 pt-4">
            Dengan menekan tombol batalkan Anda akan membatalkan pembelian Anda.
          </p>

          <div className=" px-4 gap-3 grid md:grid-cols-2 pt-8 pb-5 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              onClick={navigateToLogin}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-lg px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Batalkan
            </button>
            <button
              onClick={onClose}
              type="button"
              className="w-full inline-flex justify-center px-4 py-2  text-base font-medium text-[#1E50AF]"
            >
              Tidak
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPembatalan;
