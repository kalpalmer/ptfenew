"use client";

import ModalChangeEmail from "libs/components/modals/ModalChangeEmail";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const ChangeEmail = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const [canOpenModal, setCanOpenModal] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleSendEmail = () => {
    if (newEmail.trim() !== "") {
      openModal();
    }
  };

  useEffect(() => {
    // Memeriksa apakah email baru sudah diisi untuk mengatur state canOpenModal
    if (newEmail.trim() !== "") {
      setCanOpenModal(true);
    } else {
      setCanOpenModal(false);
    }
  }, [newEmail]);

  return (
    <div className="min-h-screen flex items-center justify-center  mx-auto">

      <div className="flex flex-col">
        <h1 className="text-[#333333] font-bold text-2xl leading-10 text-center">
          Ganti Email
        </h1>
        <h2 className="text-sm font-normal leading-6 text-[#333333] text-center  md:py-4">
          Pastikan email anda aktif agar kami dapat mengirim kode verifikasi
        </h2>

        <div className="bg-white  p-8 rounded-md shadow-lg w-[350px] md:h-auto h-auto  md:w-[500px] space-y-4 mx-auto mt-8 lg:mt-0">

          <div className="space-y-2">
            <p className="text-black text-sm font-normal leading-6">Email Lama</p>
            <div className="relative items-center flex justify-center pb-8">
              <input
                type="text"
                className="w-full border rounded-md p-2"
                disabled
              />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-black text-sm font-normal leading-6">Email Baru</p>
            <div className="relative items-center flex justify-center">
              <input
                type="text"
                placeholder="Masukan Email Baru"
                className="w-full border rounded-md p-2"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-8">
            <button
              onClick={handleSendEmail}
              className={`bg-[#1E50AF] cursor-pointer flex justify-center text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-800 w-full`}
              disabled={!canOpenModal} // Menggunakan negasi dari canOpenModal untuk men-disable tombol jika email baru belum diisi
            >
              Kirim
            </button>
          </div>
        </div>
        {isModalOpen && <ModalChangeEmail onClose={closeModal} />}

      </div>
    </div>
  );
};

export default ChangeEmail;
