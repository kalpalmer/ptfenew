import { useState } from "react";
import ModalPayment from "../modals/ModalPayment";
import MainDetailInvoice from "../screen/detail-invoice/Main";
import CardInvoice from "./CardInvoice";

const CardFlip = ({
  title,
  locations,
  type,
  percent,
  collect,
  needs,
  invest,
  grade,
  duration,
  roi,
  saldo,
}) => {
  const initialBalance = 20000000;
  const [point, setPoint] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [idrValue, setIdrValue] = useState("");
  const [inputValue, setInputValue] = useState("");

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  const togglePoint = () => {
    setPoint(!point);
  };

  const formatInputValue = (value) => {
    if (value === "") return "";
    const formattedValue = parseFloat(value.replace(/,/g, "")).toLocaleString(
      "en-US"
    );
    return formattedValue;
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(formatInputValue(newValue));
  };

  const updateIdrValue = () => {
    const newIdrValue = inputValue;
    setIdrValue(newIdrValue);
  };

  return (
    <div className={` ${isFlipped ? "flip" : ""}`}>
      <div
        className={`bg-white flex flex-col shadow-xl rounded-xl space-y-4 px-6 py-8 w-full lg:w-[500px] ${isFlipped ? "hidden" : ""
          }`}
      >
        {/* CARD 1 */}
        <div className="flex flex-row items-center justify-between gap-2">
          <div className="space-y-2 text-sm md:text-base">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-gray-500">{locations}</p>
          </div>
          <span className="bg-gray-300 px-2 py-1 rounded-full text-center font-semibold text-gray-600 text-sm md:text-base">
            {type}
          </span>
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />
        {/* ROW 1 */}
        <div className="flex flex-col space-y-2 pt-6">
          <div>
            <hr className="border-4 border-gray-300 rounded-full w-full" />
            <hr className="-mt-2  border-4 border-[#4072D6] rounded-full w-full" />
          </div>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-1">
              <img alt="time" src="/icon/icon-time.png" className="w-5" />
              <p className="text-black text-sm md:text-base font-medium">
                Pendanaan Selesai
              </p>
            </div>
            <p className="text-black text-sm md:text-base font-medium">
              {percent}%
            </p>
          </div>
        </div>
        {/* ROW 2 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Dana Terkumpul
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {collect}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Kebutuhan Dana
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {needs}
            </p>
          </div>
        </div>
        {/* ROW 3 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Minimal Investasi
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {invest}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Grade
            </p>
            <p className="text-end text-black text-sm md:text-base font-medium">
              {grade}
            </p>
          </div>
        </div>
        {/* ROW 4 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Durasi
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              {duration}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Estimasi ROI (per tahun)
            </p>
            <p className="text-end text-black text-sm md:text-base font-medium">
              {roi}%
            </p>
          </div>
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />

        <div className="flex flex-row items-center gap-2">
          <button
            className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full  mx-auto "
            onClick={toggleFlip}
          >
            Investasi Sekarang
          </button>
          <img
            className="w-10 h-10 p-2 shadow-xl rounded-lg"
            src="/icon/ic_share.png"
          />
        </div>
      </div>
      {/* CARD 2 */}
      <div
        className={`bg-white flex flex-col shadow-xl rounded-xl space-y-4 px-6 py-8 w-full lg:w-[500px] ${isFlipped ? "" : "hidden"
          }`}
      >
        <p
          className="cursor-pointer text-base font-semibold text-black w-max"
          onClick={toggleFlip}
        >
          {"<"} Kembali
        </p>

        {/* ROW 1 */}
        <div className="bg-[#5380DA] rounded-lg flex flex-col space-y-2 p-4">
          <div className="flex flex-row justify-between">
            <p className="text-white text-xs md:text-base font-light">
              Saldo saat ini
            </p>
            <p className="text-white text-sm md:text-base font-medium">
              IDR {saldo}
            </p>
          </div>
          <div className="flex flex-row justify-between">
            <p className="text-white text-xs md:text-base font-light">Points</p>
            <p className="text-white text-sm md:text-base font-medium">IDR 0</p>
          </div>
        </div>
        {/* ROW 2 */}
        <div className="space-y-2">
          <p>Masukkan jumlah investasi</p>
          <input
            placeholder="IDR"
            className="border-2 border-gray-400 rounded p-2 w-full"
            type="text"
            value={inputValue}
            onChange={handleInputChange}
          />
          <div className="flex flex-row gap-2">
            <input
              id="points"
              name="points"
              value="points"
              type="checkbox"
              className="border-blue-400"
              onChange={togglePoint}
            />
            <label htmlFor="points" className="text-sm" onChange={togglePoint}>
              Gunakan Propertree Points
            </label>
          </div>
          {point === true ? (
            <>
              <p className="font-semibold text-xl text-green-700">IDR 0</p>
            </>
          ) : null}
          <br />
          <hr className="border border-gray-300 rounded-full w-full " />
          <br />
          <button
            className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full mx-auto"
            onClick={() => {
              openModal();
              updateIdrValue();
            }}
          >
            Lanjutkan
          </button>
          <ModalPayment
            idrValue={idrValue}
            isOpen={isModalOpen}
            onClose={closeModal}
          />
          <div className="hidden">
            <CardInvoice idrValue={idrValue} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFlip;
