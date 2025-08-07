"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import LeftArrow from "@assets/icon/LeftArrow";

const ForgetPasswordView = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();

    // Fungsi untuk menangani navigasi setelah tombol diklik
  const handleKirim = () => {
    // Di sini Anda bisa menambahkan validasi email jika perlu
    if (email.trim() !== "") {
      // Arahkan ke halaman verifikasi yang sudah ada
      router.push("/verification-forget-password");
    } else {
      alert("Harap isi alamat email Anda.");
    }
  };
  
  return (
    <div className="min-h-screen bg-[#F9FAFD]">
      <title>Lupa Kata Sandi | Propertree</title>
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
            <a href="/login" className="flex items-center group">
              <LeftArrow width={24} height={24} />
              <p className="ml-2 text-sm font-medium text-[#1E50AF] group-hover:underline">
                Kembali ke Halaman Masuk
              </p>
            </a>
          </div>
          <div className="text-center">
            <p className="text-xl font-semibold text-[#333333]">
              Atur Ulang Kata Sandi
            </p>
            <p className="text-base leading-6 text-[#4F4F4F] mt-2">
              Masukan alamat email yang terhubung dengan akun Anda
            </p>
          </div>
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
          <button
            className="bg-[#1E50AF] text-white font-semibold py-2.5 px-4 rounded-md w-full hover:bg-opacity-90 transition-colors"
            onClick={handleKirim}
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgetPasswordView;