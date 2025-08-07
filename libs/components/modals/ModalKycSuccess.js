// Modal.js
import React from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

import animationData from "/public/lottieAnimation/success.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const ModalKycSuccess = ({ onClose }) => {
  const router = useRouter();

  const navigateToDashboard = () => {
    router.push("/dashboard/portfolio");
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
            <h3 className="text-[#4F4F4F] text-base leading-7 font-bold">
              Pengisian KYC Berhasil
            </h3>
          </div>
          <div className="mx-auto max-w-[150px]">
            <Lottie animationData={animationData} loop={false} />
          </div>
          <p className="text-center px-4 text-base pb-6 leading-7 font-normal text-[#333333]">
            Data KYC Anda berhasil dikirim dan akan segera diverifikasi oleh tim
            kami.
          </p>

          <div className="bg-gray-50 px-4 pb-5 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              onClick={navigateToDashboard}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Kembali ke Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalKycSuccess;
