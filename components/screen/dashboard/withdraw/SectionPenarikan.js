import ModalSuccessWithdraw from "@/libs/components/modals/ModalSuccessWithdraw";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const SectionPenarikan = ({ currentBalance, setCurrentBalance }) => {
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const adminBank = "5000";
  function formatWithSeparator(value) {
    return value.toLocaleString("en-EN");
  }

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount - adminBank);
    setIsModalVisible(true);
    if (isNaN(amount) || amount <= 0) {
      setMessage("Nominal Wajib Diisi.");
      return;
    }

    if (amount < 93500) {
      setMessage("Minimal penarikan Rp 100,000");
      return;
    }

    if (amount > currentBalance) {
      setMessage("Saldo anda tidak mencukupi!");
      return;
    }

    const updatedBalance = currentBalance - amount;
    setCurrentBalance(updatedBalance);

    setMessage(

    );
    setWithdrawAmount("");
  };
  const closeModal = () => {
    setIsModalVisible(false);
  };
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-6 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Penarikan
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>

        <div className="grid  pb-6 shadow-md rounded-lg grid-cols-1 md:grid-cols-2">
          <div className="p-6 justify-center rounded-lg flex flex-col space-y-4">
            <div
              className="relative rounded-xl lg:w-[350px] p-4 border"
              style={{
                background: "linear-gradient(to right, #070707, #404040)",
              }}
            >
              {/* Konten lainnya */}
              <p className="text-[#F2F2F2] pb-4 text-sm font-normal leading-5">
                Bank BSI
              </p>
              <img
                src="/illustration/ill_chip.svg"
                alt="chip"
                loading="lazy"
                className="w-12"
              />
              <p className="text-[#F2F2F2] pt-10 text-xl font-normal leading-5">
                2404 9283 7482 9384
              </p>
              <p className="text-[#F2F2F2] pt-3 text-sm font-normal leading-5">
                Cartridge Ryan Fraditya
              </p>
            </div>

            <p className="font-normal pt-4 text-sm text-black leading-6">
              Isi Nominal
            </p>
            <input
              className="border-2 border-gray-400  rounded p-2"
              type="text"
              placeholder="Masukan Nominal"
              value={
                withdrawAmount === "" ? "" : formatWithSeparator(withdrawAmount)
              }
              onChange={(e) => {
                const numericValue = parseFloat(
                  e.target.value.replace(/,/g, "")
                );
                setWithdrawAmount(isNaN(numericValue) ? "" : numericValue);
              }}
            />
            {message?.length ? <p className="text-red-600">{message}</p> : null}
            <div className="py-4">
              <button
                className="bg-[#1E50AF]   rounded-md text-white text-sm md:text-base font-semibold p-2 md:p-3  w-full ml-auto"
                onClick={handleWithdraw}
              >
                Tarik Saldo
              </button>
            </div>
            {!message && isModalVisible && (
              <ModalSuccessWithdraw onClose={closeModal} />
            )}
            <div className="rounded-lg p-4 bg-[#FFEBAC]">
              <p className="text-[#4F4F4F] text-sm leading-6 font-normal">Jika ada kendala silahkan  hubungi kami</p>
              <p className="text-[#4F4F4F] text-sm leading-6 font-normal pt-1">0821 1118 0602 atau support@propertree.id</p>
            </div>
          </div>

          <div className="p-6  md:w-11/12 bg-[#F2F8FD]  rounded-lg  flex flex-col space-y-4">
            <p className="font-normal leading-6 text-base">
              Ketentuan Penarikan
            </p>
            <ul className="font-normal text-[#333333] text-base list-disc list-outside pl-6">
              <li className="pb-2">
                Dana akan masuk ke rekening yang sudah Anda hubungkan
              </li>
              <li className="pb-2">Penarikan dana minimal IDR 100.000</li>
              <li className="pb-2">
                Dana akan masuk ke rekening Anda maksimal 2 hari kerja
              </li>
              <li className="pb-2">
                Anda akan dikenakan biaya penarikan sebesar IDR 5.000
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPenarikan;
