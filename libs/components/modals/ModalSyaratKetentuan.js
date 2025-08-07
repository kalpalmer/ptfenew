'use client';

import React, { useState, useEffect } from "react";
import { RenderListAlpha } from "../screen/register/LisSyaratKetentuan";
import { useRouter } from "next/navigation";
import { syaratKetentuan } from "models";

const ModalSyaratKetentuan = ({ item, onClose }) => {
  const router = useRouter();

  const navigateToLogin = () => {
    router.push("/verification-register");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen p-4 text-center">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        <div
          className="inline-block align-middle bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all my-8 w-full max-w-lg md:max-w-4xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="bg-white flex justify-between items-center px-6 py-4 border-b">
            <h3 className="text-black text-xl leading-8 font-bold" id="modal-headline">
              Syarat dan Ketentuan Pemodal
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 focus:outline-none"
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

          <div className="p-6">
            <p className="text-[#EB5757] text-base font-normal leading-7 italic text-center mb-4">
              Scroll sampai habis sebelum menyetujui Syarat dan Ketentuan
            </p>
            
            <div className="bg-[#F9FAFE] p-4 rounded-lg overflow-y-auto max-h-80">
              {syaratKetentuan.map((e) => (
                <div className="mb-6" key={e.title}>
                  <h2 className="text-xl font-semibold">{e.title}</h2>
                  <RenderListAlpha data={e.list} />
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-4 border-t" onClick={navigateToLogin}>
            <label className="inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="form-checkbox cursor-pointer h-5 w-5 text-[#1E50AF] rounded border-gray-300 focus:ring-[#1E50AF]"
              />
              <span className="ml-3 text-black text-base leading-7 font-normal">
                Saya menyetujui syarat dan ketentuan yang berlaku
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalSyaratKetentuan;