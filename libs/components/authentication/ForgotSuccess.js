"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import EyeOpen from "@/public/icon/EyesOpen";
import EyeClosed from "@/public/icon/EyesClosed";
import LeftArrow from "@/public/icon/LeftArrow";

const ForgotSuccessView = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordSecond, setPasswordSecond] = useState("");
  const router = useRouter();
  const { pathname } = router;
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordSecond, setShowPasswordSecond] = useState(false);
  const handlePasswordVisibilityToggle = () => {
    setShowPassword(!showPassword);
  };
  const handlePasswordVisibilityToggleSecond = () => {
    setShowPasswordSecond(!showPasswordSecond);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFD] mx-auto">
      <title>Kata Sandi Baru | Propertree</title>

      <div className="flex flex-col">
        <div className="bg-white  p-8 rounded-md shadow-lg w-[350px] md:h-auto h-auto  md:w-[500px] space-y-4 mx-auto mt-8 lg:mt-0">
          <p className="text-xl font-medium text-center text-[#333333]">
            Kata Sandi Baru
          </p>
          <div className="flex flex-row gap-1 py-2 text-center justify-center font-normal">
            <p className="text-base text-center leading-6 text-[#4F4F4F]">
              Masukkan kata sandi baru Anda
            </p>
          </div>
          <div className="space-y-2 relative">
            <p className="font-normal text-sm">Kata Sandi</p>
            <div className="relative items-center flex justify-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan Kata Sandi"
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

          <div className="space-y-2 relative">
            <p className="font-normal text-sm">Ulangi Kata Sandi</p>
            <div className="relative items-center flex justify-center">
              <input
                type={showPasswordSecond ? "text" : "password"}
                placeholder="Ulangi Kata Sandi"
                className="w-full border rounded-md p-2"
                value={passwordSecond}
                onChange={(e) => setPasswordSecond(e.target.value)}
              />
              <div
                className="absolute  right-4  items-center pl-3 cursor-pointer text-gray-300 "
                onClick={handlePasswordVisibilityToggleSecond}
              >
                {showPasswordSecond ? (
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
              Minimal 8 karakter dengan kombinasi huruf besar, huruf kecil, dan
              angka
            </li>
            <li className="pb-2">Berbeda dengan nama email Anda</li>
            <li className="pb-2">
              Tidak menggunakan kata sandi yang mudah ditebak
            </li>
          </ul>
          <div className="pt-4">
            <button
              className="bg-[#4072D6]  text-white font-semibold py-2 px-4 rounded hover:bg-blue-600 w-full"
              // onClick={handleLogin}
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotSuccessView;
