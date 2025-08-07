// Modal.js
import React from "react";
import { useRouter } from "next/navigation";
import SuccessIcon from "@assets/icon/Success";

const ModalNewPassword = ({ item, onClose }) => {
     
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
                    className="inline-block  align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-headline"
                >
               
                    <div className="flex justify-center pt-12 pb-4">
                        <SuccessIcon />
                    </div>
                   <p className="text-[#333333] font-bold text-xl leading-8 text-center pb-3">Kata Sandi Telah Dirubah</p>
                   <p className="text-[#333333] font-normal text-base leading-7 text-center pb-6">Selamat! Kata sandi Anda berhasil diubah.</p>


                    <div className="bg-gray-50 px-4 pb-12 sm:px-6 sm:flex sm:flex-row-reverse">
                        <button
                        
                            onClick={navigateToLogin}
                            type="button"
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  "
                        >
                            Kembali ke Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalNewPassword;
