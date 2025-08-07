"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import users from "/resources/codeEmail.json";

const VerifEmail = () => {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const handleCodeEmail = () => {
    const user = users.users.find(
      (u) => u.code === code
    );

    if (user) {
      router.push("/dashboard/profile/verification-email/change-email");
      alert("Berhasil Memasukan Kode Verifikasi");
    } else {
      alert("Periksa Kembali Kode Verifikasi Anda");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  mx-auto">
      <title>Verifikasi Email | Propertree</title>

      <div className="flex flex-col">
        <h1 className="text-[#333333] font-bold text-2xl leading-10 text-center">
          Verifikasi Email
        </h1>
        <h2 className="text-sm font-normal leading-6 text-[#333333] text-center  md:py-4">
          Masukkan kode verifikasi yang sudah kami kirimkan melalui email Anda berlaku untuk 5 menit
        </h2>

        <div className="bg-white  p-8 rounded-md shadow-lg w-[350px] md:h-auto h-auto  md:w-[500px] space-y-4 mx-auto mt-8 lg:mt-0">
          <img
            src="/icon/VerifEmail.svg"
            alt="Verif-Email-Icon"
            className="mx-auto pt-12 pb-8"
          />
          <div className="space-y-2 relative">
            <div className="relative items-center flex justify-center">
              <input
                type="text"
                placeholder="Kode Verifikasi"
                className="w-full border rounded-md p-2"
                value={code}
                onChange={(e) => setCode(e.target.value)}

              />

            </div>
          </div>

          <div className="pt-8 ">
            <button
              onClick={handleCodeEmail}
              className="bg-[#1E50AF] flex justify-center text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-800 w-full"
            >
              <img
                src="/icon/PadlockIcon.svg"
                className="pr-2"
              />
              Verifikasi Email
            </button>
          </div>
          <div className="pt-4 ">
            <button
              // onClick={navigateToChangeEmail}
              className=" text-[#1E50AF] font-semibold py-2 px-4 rounded-md hover:bg-[#F3F8FE] w-full"
            >
              Kirim Ulang Kode
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifEmail;
