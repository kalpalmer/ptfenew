"use client";

import EyeClosed from "@assets/icon/EyesClosed";
import EyeOpen from "@assets/icon/EyesOpen";
import ModalSyaratKetentuan from "libs/components/modals/ModalSyaratKetentuan";
import { useRouter } from "next/navigation";
import { useState } from "react";

const RegistView = () => {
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

  const isFormValid =
    email.trim() !== "" && password.trim() !== "" && selectedOption !== "";
  const handleFormSubmit = () => {
    // Show modal only if the form is valid
    if (isFormValid) {
      setIsModalVisible(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFD]">
      <title>Register | Propertree</title>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8">
          <img
            src="/logo/logopropertree.png"
            loading="lazy"
            className="w-48 h-auto cursor-pointer mx-auto"
            onClick={() => router.push("/")}
          />
        </div>
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg w-full max-w-md mx-auto space-y-5">
          <p className="text-xl font-medium text-center text-[#333333]">
            Buat akun baru
          </p>

          <div className="space-y-2">
            <p className="font-normal text-sm">Email</p>
            <input
              type="text"
              placeholder="propertree@gmail.com"
              className="w-full rounded-md border p-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <p className="font-normal text-sm">Nomor HP</p>
            <input
              placeholder="contoh : 0829 3819 2843"
              className="w-full rounded-md border p-2"
            />
          </div>

          <div className="space-y-2">
            <p className="font-normal text-sm">Mendaftar Sebagai</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className={`flex items-center border rounded-md p-3 cursor-pointer ${selectedOption === "individu" ? "border-[#1E50AF] ring-2 ring-[#1E50AF]" : "border-gray-300"}`}>
                <input
                  type="radio"
                  name="tipe-pemodal"
                  className="form-radio h-4 w-4 text-[#1E50AF] focus:ring-[#1E50AF]"
                  checked={selectedOption === "individu"}
                  onChange={() => handleRadioButtonChange("individu")}
                />
                <span className="ml-3 text-sm font-medium">
                  Pemodal Individu
                </span>
              </label>
              <label className={`flex items-center border rounded-md p-3 cursor-pointer ${selectedOption === "institusi" ? "border-[#1E50AF] ring-2 ring-[#1E50AF]" : "border-gray-300"}`}>
                <input
                  type="radio"
                  name="tipe-pemodal"
                  className="form-radio h-4 w-4 text-[#1E50AF] focus:ring-[#1E50AF]"
                  checked={selectedOption === "institusi"}
                  onChange={() => handleRadioButtonChange("institusi")}
                />
                <span className="ml-3 text-sm font-medium">
                  Pemodal Institusi
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-2 relative">
            <p className="font-normal text-sm">Kata Sandi</p>
            <div className="relative flex items-center">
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
            className="bg-[#1E50AF] text-white font-semibold py-2.5 px-4 rounded-md w-full hover:bg-opacity-90 transition-colors"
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
              Sudah memiliki akun?{" "}
              <a className="text-[#3A67C1] font-semibold hover:underline" href="/login">
                Masuk Sekarang
              </a>
            </p>
          </div>
        </div>
        {isFormValid && isModalVisible && (
          <ModalSyaratKetentuan onClose={closeModal} />
        )}
      </div>
    </div>
  );
};

export default RegistView;