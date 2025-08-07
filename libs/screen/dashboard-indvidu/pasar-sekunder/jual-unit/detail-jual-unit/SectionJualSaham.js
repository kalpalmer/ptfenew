import React, { useEffect, useState } from "react";
import modalJualUnit from "/resources/market.json";

export default function SectionJualSaham() {
    const [quantity, setQuantity] = useState(100);
  const [prices, setPrices] = useState(1000);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  function formatWithSeparator(value) {
    return value.toLocaleString("en-EN");
  }
  const handleMinusClick = () => {
    if (quantity > 100) {
      setQuantity(quantity - 100);
    }
  };
  const handleMinusClickPrices = () => {
    if (prices > 1000) {
      setPrices(prices - 1000);
    }
  };
  const handlePlusClickPrices = () => {
    setPrices(prices + 1000);
  };
  const handlePlusClick = () => {
    setQuantity(quantity + 100);
  };
  const calculateSubtotal = () => {
    return quantity * prices;
  };

  useEffect(() => {
    setPreviewData(modalJualUnit?.beli_jual_saham);
  }, []);
  useEffect(() => {
    setPreviewData(modalJualUnit?.portofolio_jual_unit[0]);
  }, []);
  return (
    <section>
      <div className="bg-white shadow-400 mt-4 border md:rounded-lg">
        <div className=" flex flex-col">
          <div className="md:px-6 px-3 md:pt-6 pt-3 md:pb-4 pb-2 flex flex-col space-y-4">
            <p className="text-[#4D4D4D] font-semibold md:text-xl text-lg leading-8">
              Jual Saham
            </p>
            <hr className="border border-[#F2F2F2] w-full" />
            <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
              <div>
                <div
                  className="rounded-md"
                  style={{
                    background: "linear-gradient(to left, #4072D6, #668EDE)",
                  }}
                >
                  <div className="flex justify-between p-3">
                    <p className="text-white font-semibold text-xl leading-8">
                      Unit Saya
                    </p>
                    <p className="text-white font-semibold text-xl leading-8">
                      200{" "}
                    </p>
                  </div>
                </div>
              <div>
              <div className="flex flex-row pb-10 pt-6">
              <p className="text-[#4F4F4F] md:text-base font-normal leading-7 text-center md:mr-auto flex pr-2 pt-2 justify-center ">
                Jual di Harga
              </p>
              <button
                className="rounded-full border-2 px-2 py-2 border-[#1E50AF] "
                onClick={handleMinusClickPrices}
              >
                <img src="/icon/Minus.svg" alt="MinusIcon" />
              </button>
              <input
                type="text"
                value={prices}
                onChange={(e) => setPrices(Number(e.target.value))}
                placeholder="IDR  100"
                className="w-1/3 border text-center rounded mx-4"
              />
              <button
                className="rounded-full border-2 px-2 py-2 border-[#1E50AF]"
                onClick={handlePlusClickPrices}
              >
                <img src="/icon/Plus.svg" alt="PlusIcon" />
              </button>
            </div>
            <div className="flex">
              <p className="text-[#4F4F4F] md:text-base font-normal leading-7 text-center md:mr-auto pr-4 pt-2 flex justify-center">
                Jumlah Unit
              </p>
              <button
                onClick={handleMinusClick}
                className="rounded-full border-2 px-2 py-2 border-[#1E50AF] "
              >
                <img src="/icon/Minus.svg" alt="MinusIcon" />
              </button>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="  100"
                className="w-1/3 border text-center rounded mx-4"
              />
              <button
                onClick={handlePlusClick}
                className="rounded-full border-2 px-2 py-2 border-[#1E50AF]"
              >
                <img src="/icon/Plus.svg" alt="PlusIcon" />
              </button>
            </div>
            <div className="flex justify-between pt-6">
              <p className="text-[#828282] text-sm leading-6 font-normal">
                Subtotal
              </p>
              <p className="text-[#4F4F4F] md:text-base leading-7 font-semibold">
                IDR {calculateSubtotal().toLocaleString()}
              </p>
            </div>
            <div className="pt-6 pb-4">
              <button
                className="bg-[#1E50AF] text-white font-semibold py-2 px-4 rounded-md  w-full"
                onClick={openModal}
              >
                Jual Saham
              </button>
            </div>
              </div>
              </div>
              <div>
                <div className="bg-[#F2F2F2] rounded-md p-3">
                  <div className="flex justify-between">
                    <h1 className="text-black md:text-base text-sm font-normal leading-7">
                      AJSA
                    </h1>
                    <p className="text-[#828282] md:text-sm font-normal leading-6">
                      Harga Saat Ini
                    </p>
                  </div>
                  <div className="flex justify-between pt-1">
                    <h1 className="text-[#828282] md:text-base text-sm font-semibold leading-6">
                      PT Cakrawala
                    </h1>
                    <p className="text-[#828282] md:text-sm font-normal leading-6">
                      Harga Saat Ini
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div>
                      <div className="flex justify-between mt-4">
                        <h1 className="text-[#828282] text-xs font-semibold leading-6">
                          HIGH (IDR)
                        </h1>
                        <h1 className="text-black text-sm font-semibold leading-6">
                          1.700
                        </h1>
                      </div>
                      <div className="flex justify-between mt-4">
                        <h1 className="text-[#828282] text-xs font-semibold leading-6">
                          HIGH (IDR)
                        </h1>
                        <h1 className="text-black text-sm font-semibold leading-6">
                          1.700
                        </h1>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mt-4 md:ml-6">
                        <h1 className="text-[#828282] text-xs font-semibold leading-6">
                          LOW (IDR)
                        </h1>
                        <h1 className="text-black text-sm font-semibold leading-6">
                          1.700
                        </h1>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="grid mt-3 grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="border p-3 border-[#E0E0E0] rounded-md">
                      <div className="flex justify-between">
                        <h1 className="text-black md:text-base font-semibold leading-7">Jumlah</h1>
                        <h1 className="text-black md:text-base font-semibold leading-7">Beli</h1>
                      </div>
                      <div className="flex justify-between">
                        <h1 className="text-black md:text-base font-semibold leading-7 ">2</h1>
                        <h1 className="text-[#27AE60] md:text-base font-semibold leading-7">1.600</h1>
                      </div>
                    </div>
                    <div className="border p-3 border-[#E0E0E0] rounded-md">
                      <div className="flex justify-between">
                      <h1 className="text-black md:text-base font-semibold leading-7">Jumlah</h1>
                      <h1 className="text-black md:text-base font-semibold leading-7">Jual</h1>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
