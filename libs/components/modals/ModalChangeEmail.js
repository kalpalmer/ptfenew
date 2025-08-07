// Modal.js
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SuccessIcon from "@assets/icon/Success";

const ModalChangeEmail = ({ item, onClose }) => {
    const [isLoading, setIsLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        const redirectTimer = setTimeout(() => {
            router.push("/login");
        }, 5000);

        // Clear the loading state when the component unmounts
        return () => {
            clearTimeout(redirectTimer);
            setIsLoading(false);
        };
    }, [router]);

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

                    <div className="flex justify-center pt-14 pb-8">
                        <SuccessIcon />
                    </div>
                    <p className="text-[#333333] font-bold text-xl leading-8 text-center pb-3">Terimakasih Telah Mendaftar</p>
                    <div className="flex">
                        {isLoading && (
                        <img
                            src="/icon/Loading.svg"
                            alt="LoadingIcon"
                            className="animate-spin ml-8 mr-5 mx-auto"
                        />
                        )}
                        <p className="text-[#828282] italic font-normal text-sm leading-7 pr-8 pt-4  pb-6">Anda akan berpindah ke halaman login secara otomatis waktu sampai 5 detik. Jika tidak bisa silahkan klik tombol dibawah</p>
                    </div>

                    <div className="bg-gray-50 px-4 pb-8 sm:px-6 sm:flex sm:flex-row-reverse">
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
        </div >
    );
};

export default ModalChangeEmail;
