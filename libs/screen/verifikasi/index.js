"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, ChevronRight, Smartphone } from "react-feather";
import Link from "next/link";
import LeftArrow from "@assets/icon/LeftArrow";
import ModalEmail from "libs/components/modals/ModalEmail";

const ForgetView = () => {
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
    <div className="min-h-screen bg-[#F9FAFD]">
      <title>Pilih Metode Verfikasi | Propertree</title>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8">
          <img
            src="/logo/logopropertree.png"
            alt="logo-propertree"
            loading="lazy"
            className="w-48 h-auto cursor-pointer mx-auto"
            onClick={() => router.push("/")}
          />
        </div>
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg w-full max-w-md mx-auto space-y-5">
          <div className="flex items-center">
            <a href="/forget-password" className="flex items-center group">
              <LeftArrow width={24} height={24} />
              <p className="ml-2 text-sm font-medium text-[#1E50AF] group-hover:underline">
                Kembali ke Atur Ulang Kata Sandi
              </p>
            </a>
          </div>
          <div className="text-center">
            <p className="text-xl font-semibold text-[#333333]">
              Pilih Metode Verifikasi
            </p>
            <p className="text-base leading-6 text-[#4F4F4F] mt-2">
              Pilih salah satu metode dibawah ini untuk melakukan Verifikasi
            </p>
          </div>

          {/* Container untuk pilihan verifikasi */}
          <div className="pt-2">
            <div
              className="flex items-center justify-between p-4 border border-[#E0E0E0] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={openModal}
            >
              <div className="flex items-center gap-4">
                <Mail color="#1E50AF" size={28} />
                <div className="flex flex-col text-left">
                  <span className="text-black text-base font-semibold">
                    Kirim Link Verifikasi ke Email
                  </span>
                  <span className="text-sm font-normal text-gray-500">
                    proper****@gmail.com
                  </span>
                </div>
              </div>
              <ChevronRight color="#000F4699" />
            </div>

            <Link href={"/verification-sms"}>
              <div className="mt-4 flex items-center justify-between p-4 border border-[#E0E0E0] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <Smartphone color="#1E50AF" size={28} />
                  <div className="flex flex-col text-left">
                    <span className="text-black text-base font-semibold">
                      SMS Kode Verifikasi ke
                    </span>
                    <span className="text-sm font-normal text-gray-500">
                      ****-****-7821
                    </span>
                  </div>
                </div>
                <ChevronRight color="#000F4699" />
              </div>
            </Link>
          </div>
        </div>
        {isModalOpen && <ModalEmail onClose={closeModal} />}
      </div>
    </div>
  );
};

export default ForgetView;