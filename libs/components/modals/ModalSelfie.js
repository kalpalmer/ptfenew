"use client";

import { syaratKetentuan } from "@/models";
import React, { useState, useEffect } from "react";
import { RenderListAlpha } from "../screen/register/LisSyaratKetentuan";
import { useRouter } from "next/navigation";

const ModalSelfie = ({ item, onClose }) => {
  const router = useRouter();

  const navigateToLogin = () => {
    router.push("/verification-register");
  };
  return (
    <div className="fixed inset-0">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity">
          <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>
        &#8203;
        <div
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg md:max-w-4xl sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="bg-white flex justify-between px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-[#4F4F4F] font-bold text-base leading-7">
              Tutorial Foto Selfie
            </h3>
            <div className="flex justify-end ">
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <hr className="md:mx-6 mx-4 border-[#E0E0E0] border" />
          <div className="md:grid-cols-2 grid-cols-1 grid mx-6 gap-4 pt-8">
            <div className="rounded-lg">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/SuccessSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Swafoto jelas dan closeup serta cahaya cukup <br />
                  (Clear and close-up selfies and sufficient light)
                </p>
              </div>
            </div>
            <div className="rounded-lg">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/FailedSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Tidak dianjurkan menggunakan kacamata <br />
                  (Not recommended to use glasses)
                </p>
              </div>
            </div>
          </div>
          <div className="md:grid-cols-2 grid-cols-1 grid mx-6 gap-4 ">
            <div className="rounded-lg pt-4 pb-2">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/FailedSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Swafoto tidak boleh hadap samping <br /> (selfies can not be
                  sideways)
                </p>
              </div>
            </div>
            <div className="rounded-lg pt-4 pb-2">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/FailedSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Swafoto tidak boleh memegang e-ktp <br />
                  (Selfies are not allowed to hold e-KTP)
                </p>
              </div>
            </div>
          </div>
          <div className="md:grid-cols-2 grid-cols-1 grid mx-6 gap-4 pb-8">
            <div className="rounded-lg pt-4 pb-2">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/FailedSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Swafoto harus cukup cahaya <br />
                  (Selfie must have enough light)
                </p>
              </div>
            </div>
            <div className="rounded-lg pt-4 pb-2">
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                <img src="/icon/FailedSelfie.svg" alt="Icon-Image" />
                <p className="pt-3 text-[#828282] text-center italic font-normal leading-6 text-sm">
                  Swafoto tidak boleh tertutup <br />
                  (Selfie can not be covered)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalSelfie;
