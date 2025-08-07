import React, { useRef } from "react";

const ModalPembayaranManual = ({ item, onClose }) => {
  const fileInputRef = useRef(null);
  const handleFileSelect = () => {
    fileInputRef.current.click();
  };
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    console.log("Selected File:", file);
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
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="bg-white  flex justify-between px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-[#4F4F4F] text-base leading-7 font-bold">
              Unggah Bukti Pembayaran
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
          <p className="text-black text-base leading-7 font-bold px-6 pt-4"></p>
          <p className="text-[#4F4F4F] text-base pb-6 leading-6 px-6 font-nromal">
            Pastikan bukti pembayaran menampilkan:
          </p>
          <div className="px-6 grid md:grid-cols-2 grid-cols-1">
            <ul className="font-normal text-[#4F4F4F] leading-6 text-base list-disc list-outside  px-6 pb-8">
              <li className="pb-2 ">Tanggal/Waktu Transfer</li>
              <li className="pb-2">Status Berhasil</li>
            </ul>
            <ul className="font-normal text-[#4F4F4F] leading-6 text-base list-disc list-outside  px-6 pb-8">
              <li className="pb-2 ">Detail Penerima</li>
              <li className="pb-2">Jumlah Transfer</li>
            </ul>
          </div>
          <div className="px-6 pb-6">
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileUpload}
            />
            <button
              className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border"
              onClick={handleFileSelect}
            >
              <img src="/icon/IconImage.svg" alt="Icon-Image" />
              <p className="mt-2 text-[#1E50AF] font-semibold text-sm leading-6">
                Pilih Gambar
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPembayaranManual;
