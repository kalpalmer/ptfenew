import { useState } from "react";
import { useRouter } from "next/navigation";

const ModalSyaratIndividu = ({ isOpen, onClose, idrValue }) => {
  if (!isOpen) return null;
  const [isOpens, setIsOpens] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const router = useRouter();

  const toggleAccordion = () => {
    setIsOpens(!isOpens);
  };

  const toggleAccordions = () => {
    setIsOpened(!isOpened);
  };

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 shadow-2xl">
      <div className={` ${isFlipped ? "flip" : ""}`}>
        {/* TOTAL PEMBAYARAN */}
        <div
          className={`w-full md:w-[600px] px-2 md:px-0 ${
            isFlipped ? "hidden" : ""
          }`}
        >
          <div className="bg-[#5380DA] p-8 rounded-t-lg shadow-md ">
            <div
              className="flex flex-row justify-between text-white text-lg font-semibold items-center mb-4"
              onClick={onClose}
            >
              <div className="flex flex-row items-center gap-2 cursor-pointer">
                <p className="text-xl -mt-0.5">{"<"}</p>
                <h2>Pembayaran</h2>
              </div>
              <p className="text-xl -mt-0.5 cursor-pointer">{"X"}</p>
            </div>
            <div className="bg-white rounded-lg mx-auto w-full md:w-[400px] flex flex-col space-y-2 p-2 md:p-4">
              <div className="flex flex-col text-center justify-center space-y-2">
                <p className="text-gray-600 text-base lg:text-lg font-medium">
                  Total Pembayaran
                </p>
                <p className="text-[#4072D6] text-xl lg:text-2xl font-extrabold">
                  Rp {idrValue}
                </p>
              </div>
            </div>
          </div>  
          <div className="w-full bg-gray-100 p-4 md:p-8 rounded-b-lg shadow-md space-y-2 ">
            <h2 className="text-gray-600 text-base font-semibold">
              Metode Pembayaran
            </h2>
            <div className="rounded-lg flex flex-col space-y-2 md:p-4 justify-center mx-auto">
              <div className="flex flex-col text-left space-y-2 ">
                <div
                  onClick={toggleAccordion}
                  className="bg-white shadow-lg cursor-pointer p-3 rounded space-y-2"
                >
                  <div className="flex flex-row justify-between items-center">
                    <p className="text-black text-sm md:text-base font-medium">
                      Transfer Bank (Verifikasi Manual)
                    </p>
                    <p
                      className={`text-black text-sm md:text-base font-semibold ${
                        isOpens ? "rotate-90" : ""
                      }`}
                    >
                      {">"}
                    </p>
                  </div>
                  {isOpens && (
                    <div className="bg-white rounded py-2 pl-2">
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="bsi"
                          src="/logo/logo-bsi.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          7221907234
                          <br />
                          a.n. PROPERTREE SUKSES BERSAMA
                        </p>
                      </div>
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="bca"
                          src="/logo/logo-bca.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          5465546546
                          <br />
                          a.n. PROPERTREE INVESTA CENDEKIA
                        </p>
                      </div>
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="mandiri"
                          src="/logo/logo-mandiri.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          1030010292320
                          <br />
                          a.n. JASA PROPERTREE
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div
                  onClick={toggleAccordions}
                  className="bg-white  shadow-lg cursor-pointer p-3 rounded space-y-2"
                >
                  <div className="flex flex-row justify-between items-center">
                    <p className="text-black text-sm md:text-base font-medium">
                      Transfer Bank (Virtual Account)
                    </p>
                    <p
                      className={`text-black text-sm md:text-base font-semibold ${
                        isOpened ? "rotate-90" : ""
                      }`}
                    >
                      {">"}
                    </p>
                  </div>
                  {isOpened && (
                    <div className="bg-white rounded py-2 pl-2">
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="bsi"
                          src="/logo/logo-bsi.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          7221907234
                          <br />
                          a.n. PROPERTREE SUKSES BERSAMA
                        </p>
                      </div>
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="bca"
                          src="/logo/logo-bca.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          5465546546
                          <br />
                          a.n. PROPERTREE INVESTA CENDEKIA
                        </p>
                      </div>
                      <div className="items-center flex flex-row gap-2 hover:bg-blue-100 hover:rounded py-2">
                        <img
                          alt="mandiri"
                          src="/logo/logo-mandiri.png"
                          className="object-center w-20 h-max"
                        />
                        <p className="text-black text-xs font-medium">
                          1030010292320
                          <br />
                          a.n. JASA PROPERTREE
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <button
              className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full  mx-auto mt-4"
              onClick={toggleFlip}
            >
              Lanjutkan Pembayaran
            </button>
          </div>
        </div>
        {/* DETAIL PEMBAYARAN */}
        <div
          className={`w-[350px] md:w-[400px] px-2 md:px-0 ${
            isFlipped ? "" : "hidden"
          }`}
        >
          <div className="bg-gray-100 p-4 md:p-8 rounded-b-lg shadow-md space-y-2 rounded-lg">
            <div>
              <div className="flex flex-col">
                <div className="flex flex-col text-sm text-center text-gray-500 mb-1">
                  <div className="flex flex-row justify-between">
                    <div>{""}</div>
                    <p className="text-base font-medium text-black ml-4">
                      Detail Pembayaran
                    </p>
                    <div
                      onClick={onClose}
                      className="text-xl cursor-pointer text-black"
                    >
                      {"X"}
                    </div>
                  </div>
                  <p>Transaction ID 1245698754562</p>
                  <p>12 September</p>
                  <span className="text-center bg-green-200 p-2 w-max text-green-600 rounded-xl text-xs font-semibold mx-auto border-white border shadow mt-2">
                    Transaksi Selesai
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white w-full md:w-[300px] rounded-lg mx-auto flex flex-col space-y-2 p-2 md:p-4">
              <div className="flex flex-col text-center justify-center space-y-2">
                <p className="text-gray-600 text-base lg:text-lg font-medium">
                  Total Pembayaran
                </p>
                <p className="text-[#4072D6] text-xl lg:text-2xl font-extrabold">
                  Rp {idrValue}
                </p>
              </div>
            </div>
            <div className="pt-4">
              <button
                className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full  mx-auto"
                onClick={() => router.push("/dashboard/pendanaan-saya")}
              >
                Lihat Pendanaan Saya
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalSyaratIndividu;
