"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import users from "/resources/codeEmail.json";
const VerifPhone = () => {
  const router = useRouter();
  const [countdown, setCountdown] = useState(30);
  const [code, setCode] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isCountdownExpired, setIsCountdownExpired] = useState(false);
  const [isCodeResent, setIsCodeResent] = useState(false);
  const handleCodeEmail = () => {
    const user = users.users.find((u) => u.code === code);

    if (user) {
      router.push("/dashboard/profile/verification-email/change-phone");
      alert("Berhasil Memasukan Kode Verifikasi");
    } else {
      alert("Periksa Kembali Kode Verifikasi Anda");
    }
  };

  const handleResendCode = () => {
    // Implement code to resend the verification code here
    // For example, you might want to update the 'users' state or make an API call to resend the code.
    setIsCodeResent(true);
    setCountdown(30); // Reset countdown to 30 seconds
    setIsCountdownExpired(false);
  };

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prevCountdown) => prevCountdown - 1);
      }, 1000);
    } else {
      setIsCountdownExpired(true);
    }

    return () => {
      clearInterval(timer);
    };
  }, [countdown]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${
      seconds < 10 ? "0" : ""
    }${seconds}`;
  };
  return (
    <div className="min-h-screen flex items-center justify-center  mx-auto">
      <title>Verifikasi Handphone | Propertree</title>

      <div className="flex flex-col">
        <h1 className="text-[#333333] font-bold md:text-2xl text-lg leading-10 text-center">
          Verifikasi Nomor Handphone
        </h1>
        <h2 className="md:text-sm text-xs font-normal leading-6 text-[#333333] text-center  md:py-4">
          Masukkan kode OTP yang sudah kami kirimkan melalui SMS berlaku untuk 5
          menit
        </h2>

        <div className="bg-white  p-8 rounded-md shadow-lg w-[350px] md:h-auto h-auto  md:w-[500px] space-y-4 mx-auto mt-8 lg:mt-0">
          <div className="pt-8">
          <input
    type="text"
    value={code}
    onChange={(e) => setCode(e.target.value)}
    onFocus={() => setIsInputFocused(true)}
    onBlur={() => setIsInputFocused(false)}
    placeholder="Masukkan Kode OTP"
    className={`w-full border border-gray-300 rounded-md p-3 ${
      isInputFocused ? 'ring-2 ring-[#1E50AF]' : ''
    }`}
  />

            <button
              onClick={handleCodeEmail}
              className="bg-[#1E50AF] flex justify-center text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-800 w-full"
            >
              <img src="/icon/PadlockIcon.svg" className="pr-2" />
              Lanjut
            </button>
            {isCountdownExpired ? (
              <p
                onClick={handleResendCode}
                className="text-[#1E50AF] text-center pt-4 font-normal text-sm cursor-pointer leading-6"
              >
                {isCodeResent ? "Kode Dikirim Ulang" : "Kirim Ulang Kode"}
              </p>
            ) : (
              <p className="text-[#828282] font-normal text-sm leading-6 text-center pt-4">
                Kirim Ulang Kode Dalam {formatTime(countdown)} Detik
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifPhone;
