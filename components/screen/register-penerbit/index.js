"use client";

import EyeOpen from "/public/icon/EyesOpen";
import EyeClosed from "/public/icon/eyesclosed";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFD] mx-auto">
      <title>Register Penerbit | Propertree</title>
      <div className="flex flex-col">
        <div className="lg:flex lg:items-center">
          <img
            src="/logo/logopropertree.png"
            loading="lazy"
            className="w-[160px] h-[26px] md:h-max lg:w-[200px] mb-6 cursor-pointer mx-auto"
            onClick={() => router.push("/register")}
          />
        </div>{" "}
        <div className="grid md:grid-cols-2 mt-4">
          <div className="md:mt-28 mx-6">
            <img
              src="/illustration/banner-penerbit.svg"
              className="md:flex hidden"
            />
            <p className="text-[#1E50AF] md:text-3xl text-xl mt-5 font-bold leading-[53px] md:mt-[50px]">
              Kembangkan bisnis Anda bersama kami!
            </p>
            <p className="text-[#4F4F4F] md:text-xl leading-10 font-normal md:mt-4">
              Danai bisnis Anda dengan nilai pendanaan mulai dari Rp 1 Miliar
              sampai Rp 10 Miliar.
            </p>
          </div>
          <div className="bg-white p-8 rounded-md  shadow-lg mx-6 md:w-[500px] md:h-auto h-auto  space-y-4 md:mx-auto mt-8 lg:mt-0">
            <p className="text-xl font-medium text-center text-[#333333]">
              Daftar sebagai Penerbit
            </p>
            {/* <hr className="border-2 border-[#4072D6] w-20 mx-auto" /> */}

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
                  className="absolute  right-4  items-center pl-3 cursor-pointer text-gray-300 "
                  onClick={handlePasswordVisibilityToggle}
                >
                  {showPassword ? (
                    <EyeOpen width={28} height={28} />
                  ) : (
                    <EyeClosed width={28} height={28} />
                  )}
                </div>
              </div>
            </div>
            <p className="font-normal leading-6 text-sm">
              Untuk <b>melindungi akun</b> Anda. Pastikan kata sandi Anda:
            </p>
            <ul className="font-normal text-[#333333] text-sm list-disc list-outside pl-6">
              <li className="pb-2">
                Minimal 8 karakter dengan kombinasi huruf besar, huruf kecil,
                dan angka
              </li>
              <li className="pb-2">Berbeda dengan nama email Anda</li>
              <li className="pb-2">
                Tidak menggunakan kata sandi yang mudah ditebak
              </li>
            </ul>
            {/* </div> */}
            <button
              type="button"
              onClick={handleFormSubmit}
              className={`bg-[#1E50AF] text-white font-normal py-2 px-4 rounded hover:bg-[#1E50AF] w-full`}
            >
              Buatkan Akun Baru
            </button>
            <div className="flex items-center text-xs sm:text-sm">
              <p className="mx-auto font-light text-center text-slate-500 leading-6 text-xs lg:text-sm">
                Dengan mendaftar, saya menyetujui <br />
                <span className="font-normal text-[#3A67C1] pt-2">
                  Ketentuan Pengguna {` `}
                </span>
                serta{" "}
                <span className="text-[#3A67C1] font-normal">
                  Kebijakan Privasi
                </span>
              </p>
            </div>
            <div className="flex items-center text-xs sm:text-sm">
              <p className="mx-auto font-light text-center text-slate-500 leading-6 text-xs lg:text-sm">
                Sudah memiliki akun?{" "}
                <a className="text-[#3A67C1] font-normal" href="/login">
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
