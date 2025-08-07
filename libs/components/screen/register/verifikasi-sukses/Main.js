"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import LeftArrow from "@/public/icon/LeftArrow";
import { Mail, ChevronRight, Smartphone } from "react-feather";
import ModalEmail from "@/libs/components/modals/ModalEmail";
import Link from "next/link"

const VerifikasiRegistSukses = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { pathname } = router;
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState("");

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    setEmail(inputValue);
  };

  const handleContinue = () => {
    if (!email) {
      setNotification("Harap isi alamat email");
      return;
    }

    setNotification("");

    router.push("/verfication-sms");
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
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
          <div className="flex items-center  pb-6 pt-2">
            <a href="/register">
              <LeftArrow width={28} height={28} />
            </a>
            <p className="ml-2 text-sm leading-6 font-medium text-[#1E50AF]">
              <a href="/register">Kembali ke Pendaftaran</a>
            </p>
          </div>
          <p className="text-xl font-semibold text-center text-[#333333]">
            Pilih Metode Verifikasi
          </p>
          <div className="flex flex-row gap-1 py-2 text-center font-normal">
            <p className="text-base leading-6 text-[#4F4F4F]">
              Pilih salah satu metode dibawah ini untuk melakukan Verifikasi
            </p>
          </div>
          <div className="flex border border-[#E0E0E0] rounded-lg justify-between p-2 md:p-3 cursor-pointer" onClick={openModal}>
            <div className="flex gap-3">
              <Mail color="#1E50AF" className="my-3" />
              <div className="flex flex-col">
                <span className="text-black text-base font-semibold leading-7">
                  Kirim Link Verifikasi ke Email
                </span>
                <span className="text-sm font-normal leading-6 text-black">
                  proper****@gmail.com
                </span>
                <span className="text-xs md:text-sm ">{email}</span>
              </div>
            </div>
            <div className="box my-auto">
              <ChevronRight color="#000F4699" />
            </div>
          </div>
          <Link href={"/verification-register-sms"}>
          <div className="flex mt-6 border border-[#E0E0E0] rounded-lg justify-between p-2 md:p-3">
            <div className="flex gap-3">
              <Smartphone color="#1E50AF" className="my-3" />
              <div className="flex flex-col">
                <span className="text-black text-base font-semibold leading-7">
                  SMS Kode Verifikasi ke
                </span>
                <span className="text-sm font-normal leading-6 text-black">
                  ****-****-7821
                </span>
                <span className="text-xs md:text-sm ">{email}</span>
              </div>
            </div>
            <div className="box my-auto">
              <ChevronRight color="#000F4699" />
            </div>
          </div>
          </Link>
        </div>
      {isModalOpen && <ModalEmail onClose={closeModal} />}

      </div>
    </div>
  );
};

export default VerifikasiRegistSukses;
