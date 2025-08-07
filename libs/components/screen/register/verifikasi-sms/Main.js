"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import code from "/resources/otp.json";
import LeftArrow from "@assets/icon/LeftArrow";

const VerifikasiRegistSms = () => {
  const router = useRouter();
  const { pathname } = router;
  const [otp, setOtp] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (otp.length === 6) {
      handleOtp();
    }
  }, [otp]);

  const handleOtp = () => {
    const user = code.code.find((u) => u.otp === otp);

    if (user) {
      router.push("/verification-register-success");
      alert("Berhasil Memasukan OTP");
    } else {
      alert("Periksa kembali OTP Anda");
    }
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
          <div className="flex items-center  pb-8 pt-2">
            <a href="/verifiaction-register">
              <LeftArrow width={28} height={28} />
            </a>
            <p className="ml-2 text-sm leading-6 font-medium text-[#1E50AF]">
              <a href="/verification-register">Kembali ke Metode Verifikasi Register</a>
            </p>
          </div>
          <p className="text-xl font-semibold text-center text-[#333333]">
            Masukan Kode Verfikasi
          </p>
          <div className="flex flex-row gap-1  text-center font-normal">
            <p className="text-base leading-6 text-[#4F4F4F]">
              Kami telah mengirimkan kode verifikasi ke nomor hp Anda
            </p>
          </div>

          <div className="space-y-2 flex justify-center">
            <input
              type="text"
              placeholder="Masukan Kode OTP"
              className="rounded-md border p-2 mb-8 mt-8"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>


          <p className="text-[#828282] text-sm leading-6 font-normal text-center">
            Mohon Tunggu 5 Menit untuk Kirim Ulang
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifikasiRegistSms;
