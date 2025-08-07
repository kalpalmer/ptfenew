// Modal.js
import React from "react";
import Link from "next/link";

const ModalWarningEquity = ({ item, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen p-4 text-center">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        <div
          className="inline-block align-middle bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all my-8 w-full max-w-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="p-6 text-center">
            <h1 id="modal-headline" className="text-xl text-gray-800 font-bold">
              Peringatan
            </h1>
            <p className="text-sm font-normal leading-relaxed text-gray-600 mt-4">
              Anda melebihi maksimum pendanaan yang bisa dibeli. Sisa limit
              pendanaan anda adalah{" "}
              <span className="font-bold text-gray-800">IDR 2,000,000.</span> Limit pendanaan
              Anda berpengaruh dari pendapatan yang Anda pilih di profil.
            </p>
          </div>
          <div className="bg-gray-50 px-4 py-3">
            <button
              onClick={onClose}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF] transition"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalWarningEquity;