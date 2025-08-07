"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import EyeClosed from "@assets/icon/EyesClosed";
import EyeOpen from "@assets/icon/EyesOpen";
import ModalSyaratKetentuan from "libs/components/modals/ModalSyaratKetentuan";

const RegistPenerbitView = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleRadioButtonChange = (value) => {
    setSelectedOption(value);
  };
  const [showPassword, setShowPassword] = useState(false);
  const { pathname } = router;
  const [selectedOption, setSelectedOption] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const handlePasswordVisibilityToggle = () => {
    setShowPassword(!showPassword);
  };
  const closeModal = () => {
    setIsModalVisible(false);
  };

  const isFormValid = email.trim() !== "" && password.trim() !== "";
  const handleFormSubmit = () => {
    // Show modal only if the form is valid
    if (isFormValid) {
      setIsModalVisible(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFD]">
      <title>Register Penerbit | Propertree</title>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8">
          <img
            src="/logo/logopropertree.png"
            loading="lazy"
            className="w-48 h-auto cursor-pointer mx-auto"
            onClick={() => router.push("/")}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-center md:text-left">
            <img
              src="/illustration/banner-penerbit.svg"
              className="hidden md:block w-full h-auto max-w-md mx-auto"
            />
            <p className="text-[#1E50AF] text-2xl md:text-3xl font-bold leading-snug mt-6">
              Kembangkan bisnis Anda bersama kami!
            </p>
            <p className="text-[#4F4F4F] text-lg md:text-xl leading-relaxed mt-4">
              Danai bisnis Anda dengan nilai pendanaan mulai dari Rp 1 Miliar
              sampai Rp 10 Miliar.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg w-full max-w-md mx-auto space-y-4">
            <p className="text-xl font-medium text-center text-[#333333]">
              Daftar sebagai Penerbit
            </p>

            <div className="space-y-2">
              <p className="font-normal text-sm">Email</p>
              <input
                type="text"
                placeholder="propertree@gmail.com"
                className="w-full rounded-md border p-2 mb-4"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <p className="font-normal text-sm">Nomor HP</p>
              <input
                placeholder="contoh : 0829 3819 2843"
                className="w-full rounded-md border p-2 mb-4"
              />
            </div>

            <div className="space-y-2 relative">
              <p className="font-normal text-sm">Kata Sandi</p>
              <div className="relative items-center flex justify-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukan Kata Sandi"
                  className="w-full border rounded-md p-2"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div
                  className="absolute right-3 items-center cursor-pointer text-gray-400"
                  onClick={handlePasswordVisibilityToggle}
                >
                  {showPassword ? (
                    <EyeOpen width={24} height={24} />
                  ) : (
                    <EyeClosed width={24} height={24} />
                  )}
                </div>
              </div>
            </div>
            <p className="font-normal leading-6 text-sm">
              Untuk <b>melindungi akun</b> Anda. Pastikan kata sandi Anda:
            </p>
            <ul className="font-normal text-[#333333] text-sm list-disc list-outside pl-5 space-y-1">
              <li>
                Minimal 8 karakter dengan kombinasi huruf besar, huruf kecil,
                dan angka
              </li>
              <li>Berbeda dengan nama email Anda</li>
              <li>
                Tidak menggunakan kata sandi yang mudah ditebak
              </li>
            </ul>
            <button
              type="button"
              onClick={handleFormSubmit}
              className={`bg-[#1E50AF] text-white font-semibold py-2.5 px-4 rounded-md hover:bg-opacity-90 w-full transition-colors`}
            >
              Buatkan Akun Baru
            </button>
            <div className="text-center text-sm text-slate-500 leading-relaxed">
              <p>
                Dengan mendaftar, saya menyetujui <br />
                <span className="font-semibold text-[#3A67C1] cursor-pointer hover:underline">
                  Ketentuan Pengguna
                </span>
                {` `}serta{` `}
                <span className="font-semibold text-[#3A67C1] cursor-pointer hover:underline">
                  Kebijakan Privasi
                </span>
              </p>
            </div>
            <div className="text-center text-sm text-slate-500">
              <p>
                Sudah memiliki akun?{` `}
                <a className="text-[#3A67C1] font-semibold hover:underline" href="/login">
                  Masuk Sekarang
                </a>
              </p>
            </div>
          </div>
        </div>
        {isFormValid && isModalVisible && (
          <ModalSyaratKetentuan onClose={closeModal} />
        )}
      </div>
    </div>
  );
};

export default RegistPenerbitView;