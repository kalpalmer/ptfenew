// Modal.js
import React, { useEffect, useState } from "react";

const ModalJualUnit = ({ item, onClose, modalDetailJualUnit }) => {
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    setPreviewData(modalDetailJualUnit?.portofolio_detail_jual_unit[0]);
  }, []);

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
          <div className="bg-white flex justify-between px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3 className="text-[#4F4F4F] text-base leading-7 font-bold">
              Portofolio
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
          <p className="text-black text-base leading-7 font-bold px-6 pt-4">
            {previewData?.saham_code_detail_jual}
          </p>
          <p className="text-[#828282]  px-6 ">
            {previewData?.company_porto_detail_jual}
          </p>
          <div className="flex justify-between px-6 pb-2 pt-4">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Kode
            </p>
            <p className="text-black font-semibold leading-6">
              {previewData?.code_detail_jual}
            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Market Value
            </p>
            <p className="text-black font-semibold leading-6">
              {previewData?.market_value_detail_jual}
            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Pot G/L
            </p>
            <p className="text-black font-semibold leading-6">   
            {previewData?.pot_gl_detail_jual}
            
            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              % Pot G/L
            </p>
            <p className="text-black font-semibold leading-6">

            {previewData?.percent_pot_detail_jual}

            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Jumlah Unit
            </p>
            <p className="text-black font-semibold leading-6">
            {previewData?.jumlah_unit_detail_jual}


            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Last Price
            </p>
            <p className="text-black font-semibold leading-6">


            {previewData?.last_price_detail_jual}

            </p>
          </div>
          <div className="flex justify-between px-6 py-2 ">
            <p className="text-[#828282] text-sm font-semibold leading-6 ">
              Avg Value
            </p>
            <p className="text-black font-semibold leading-6">

            {previewData?.value_age_detail_jual}

            </p>
          </div>
          {/* <Link href={item.href}> */}

          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <a
              href="/dashboard/market-secondary/jual-unit/pt-propertree"
              className="w-full"
            >
              <button
                // onClick={onClose}
                type="button"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#1E50AF] text-base font-medium text-white hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E50AF]"
              >
                Jual
              </button>
            </a>
          </div>
          {/* </Link> */}
        </div>
      </div>
    </div>
  );
};

export default ModalJualUnit;
