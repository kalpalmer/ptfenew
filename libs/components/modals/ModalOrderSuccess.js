// Modal.js
import React from "react";
import { useRouter } from "next/navigation";
import animationData from "/public/lottieAnimation/success.json";
import dynamic from "next/dynamic";


const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
const ModalOrderSuccess = ({ onClose }) => {
    const router = useRouter();


    const navigateToPesanUnit = () => {
      router.push("/dashboard/market-secondary/pesan-unit");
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
                        <h3 className="text-[#4F4F4F] text-base px-6 pt-6 pb-4 text-center leading-7 font-bold">
                           Order Beli Berhasil
                        </h3>
                        <div className="mx-auto max-w-[150px]">
                    <Lottie animationData={animationData} loop={false}/>
                    </div>
                    <p className="text-center px-4 text-sm pt-5 pb-8 leading-6 font-normal text-black">Order berhasil dan telah masuk ke antrian. Jika match maka transaksi akan otomatis diproses dan saham akan dikurangi dari portofolio Anda</p>


                    <div className="bg-gray-50 px-4 pb-6 sm:px-6 sm:flex sm:flex-row-reverse">
                        <button
                            onClick={navigateToPesanUnit}
                            type="button"
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
                        >
                            Lihat Transaksi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalOrderSuccess;
