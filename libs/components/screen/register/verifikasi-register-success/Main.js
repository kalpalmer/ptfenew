"use client";

import { useRouter } from "next/navigation";
import LeftArrow from "@/public/icon/LeftArrow";
import { Mail, ChevronRight, Smartphone } from "react-feather";
import ModalEmail from "@/libs/components/modals/ModalEmail";
import Link from "next/link";
import SuccessIcon from "@/public/icon/Success";


const VerifikasiRegistOtpSukses = () => {
  const router = useRouter();
  const { pathname } = router;

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    setEmail(inputValue);
  };


  const navigateToLogin = () => {
    router.push("/login");
  };
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFD] mx-auto">
      <title>Pilih Metode Verfikasi | Propertree</title>

      <div className="flex flex-col">
        <div className="lg:flex lg:items-center">
          <img
            src="/logo/logopropertree.png"
            alt="logo-propertree"
            loading="lazy"
            className="w-[160px] h-[26px] md:h-max lg:w-[200px] mb-6 cursor-pointer mx-auto"
            onClick={() => router.push("/")}
          />
        </div>{" "}
        <div className="bg-white  p-8 rounded-md shadow-lg w-[350px] md:h-auto h-auto  md:w-[500px] space-y-4 mx-auto mt-8 lg:mt-0">
          <div className="flex justify-center">
            <SuccessIcon />
          </div>
          <div className="flex flex-row justify-center font-normal">
            <p className="text-[#333333] font-bold  text-xl leading-8">
              Akun Berhasil di Aktivasi
            </p>
          </div>
          <div className="flex flex-row gap-1 pt-4 pb-8  justify-center font-normal">
            <p className="text-[#4F4F4F] font-normal leading-7 text-center">
              Selamat, akun anda telah di aktivasi. Silahkan login untuk
              melanjutkan pengisian KYC dan mulai berinvestasi.
            </p>
          </div>
          <button
            className="bg-[#1E50AF]  text-white font-semibold py-3 px-4 rounded-md  w-full"
            onClick={navigateToLogin}
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifikasiRegistOtpSukses;
