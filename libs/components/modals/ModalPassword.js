// Modal.js
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import users from "/resources/auth.json";
import ModalOrderSuccess from "./ModalOrderSuccess";
import EyeOpen from "@assets/icon/EyesOpen";
import EyeClosed from "@assets/icon/EyesClosed";

const ModalPassword = ({ item, onClose }) => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleRegist = () => {
    const user = users.users.find((u) => u.password === password);

    if (user) {
      // If the password is correct, open the success modal
      openModal();
    } else {
      alert("Periksa kembali Email dan Password anda");
    }
  };

  const handlePasswordVisibilityToggle = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className="fixed inset-0">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity">
          <div className="absolute inset-0 bg-gray-900 opacity-75"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>
        &#8203;
        <div
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="bg-white flex justify-center px-4 ">
            <h3 className="text-[#4F4F4F] pt-6 pb-8 md:text-xl text-lg leading-7 font-bold">
              Masukkan Kata Sandi
            </h3>
          </div>
          <div className="space-y-2 relative px-6 pt">
            <div className="relative items-center flex justify-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan Kata Sandi"
                className="w-full border rounded-md p-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div
                className="absolute right-4 items-center pl-3 cursor-pointer text-gray-300 "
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
          <div className=" px-6 pt-8 pb-6  sm:flex sm:flex-row-reverse">
            <button
              onClick={handleRegist}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-lg px-4 py-2 bg-[#1E50AF] text-base font-medium text-white  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
            >
              Lanjut
            </button>
          </div>
        </div>
      </div>
      {isModalOpen && <ModalOrderSuccess onClose={closeModal} />}
    </div>
  );
};

export default ModalPassword;
