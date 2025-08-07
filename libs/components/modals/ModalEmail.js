// Modal.js
import React from "react";
import { useRouter } from "next/navigation";
import VerifEmailIcon from "@assets/icon/IconVerifEmail";

const ModalEmail = ({ item, onClose }) => {
  const router = useRouter();

  const navigateToLogin = () => {
    router.push("/login");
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
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-1/2 sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="flex justify-center pt-8">
            <VerifEmailIcon className="w-4" />
          </div>
          <p className="text-[#333333] text-xl leading-8 font-bold text-center">
            Verifikasi Email
          </p>
          <p className="text-[#333333] text-base pt-6 leading-7 font-normal px-6 text-center">
            Kami telah mengirimkan link verifikasi. Silakan periksa email Anda.
          </p>

          <div className="bg-gray-50 px-4 py-3 pb-8 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              onClick={navigateToLogin}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalEmail;
