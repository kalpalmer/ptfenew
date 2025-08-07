import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import modalJualUnit from "/resources/market.json";
import ModalJualSaham from "libs/components/modals/ModalJualSaham";

const SectionJualSaham = () => {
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

  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-6 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat  rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Jual Saham
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>

        <div className="grid pb-6 py-6 rounded-lg grid-cols-1 md:grid-cols-2">
          <div className="md:px-6 px-2 rounded-lg flex flex-col">
            <div
              className="bg-no-repeat bg-cover bg-center rounded-lg mb-6"
              style={{
                background: "linear-gradient(to left, #4072D6, #668EDE)",
              }}
            >
              <div className="flex justify-between px-5 py-3">
                <p className="text-white font-semibold text-xl leading-8">
                  Unit Saya
                </p>
                <p className="text-white font-semibold text-xl leading-8">
                 200{" "}
                </p>
              </div>
            </div>
            <div className="flex flex-row pb-10 ">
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

          <div className="p-6 mx-2 md:mx-6 bg-[#F2F2F2] rounded-lg flex flex-col space-y-4">
            <div className="flex justify-between">
              <p className="text-black md:text-base leading-7 font-normal">
                {previewData?.saham_code_jual}
              </p>

              <p className="text-[#828282] text-sm leading-6 font-normal">
                Harga Terakhir
              </p>
            </div>
            <div className="flex justify-between">
              <p className="text-[#828282] text-sm leading-6 font-semibold">
                {previewData?.company_porto_jual}
              </p>
              <p className="text-black text-sm font-normal leading-6">
                {previewData?.last_price_jual}{" "}
                <span className="text-[#27AE60]">{previewData?.pot_jual}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  High(IDR)
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.high_jual}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Low(IDR)
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.low_jual}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Prev(IDR)
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.prev_jual}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Unit
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.unit_jual}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Chg(IDR)
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.chg_jual}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Total
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.total_jual}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 ">
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Chg%
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.chg_percent_jual}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-[#828282] text-sm leading-6 font-semibold">
                  Prev(IDR)
                </p>
                <p className="text-black font-semibold leading-6 text-sm">
                  {previewData?.prev_idr_jual}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[#E0E0E0] mt-4 rounded md:mx-5 mx-2">
            <div className="md:grid md:grid-cols-4 flex justify-between  pl-10  pr-6 pt-3">
              <p className="text-black  font-semibold md:text-base leading-7">
                Jumlah
              </p>
              <p className="text-black font-semibold md:text-base leading-7">
                Beli
              </p>
              <p className="text-black font-semibold md:text-base leading-7">
                Jual
              </p>
              <p className="text-black font-semibold md:text-base leading-7">
                Jumlah
              </p>
            </div>
            {modalJualUnit?.beli_jual_saham.map((item, index) => (
              <div
                className="md:grid md:grid-cols-4  flex justify-between px-10 pt-3 "
                key={index}
              >
                <p className="text-[#828282] pl-6  font-semibold md:text-base leading-7">
                  {item?.jumlah_jual}
                </p>
                <p className="text-[#27AE60] md:pl-0 pl-8  font-semibold md:text-base leading-7">
                  {item?.beli_jual}
                </p>
                <p className="text-[#EB5757]  font-semibold md:text-base leading-7">
                  {item?.jual_jual}
                </p>
                <p className="text-[#828282] pl-10  font-semibold md:text-base leading-7">
                  {item.jumlah_dua_jual}
                </p>
              </div>
            ))}
          </div>
        </div>
        {isModalOpen && <ModalJualSaham onClose={closeModal} />}
      </div>
    </section>
  );
};

export default SectionJualSaham;
