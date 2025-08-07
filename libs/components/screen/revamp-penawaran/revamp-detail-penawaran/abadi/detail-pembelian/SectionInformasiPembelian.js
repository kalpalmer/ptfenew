// Import necessary dependencies
import IconUpload from "@/public/icon/IconUpload";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, ChevronDown } from "react-feather";
import ModalPembelian from "@/libs/components/modals/ModalPembelian";
export function SectionInformationPembelian() {
  const [quantity, setQuantity] = useState(100);
  const router = useRouter();
  const [seeMore, setSeeMore] = useState(false);
  const [seeMore1, setSeeMore1] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [selectedPaymentMethod1, setSelectedPaymentMethod1] = useState(null);
  const [selectedPaymentMethod2, setSelectedPaymentMethod2] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleMinusClick = () => {
    if (quantity > 100) {
      setQuantity(quantity - 100);
    }
  };

  const handlePlusClick = () => {
    setQuantity(quantity + 100);
  };

  const calculateSubtotal = () => {
    return quantity * 1000;
  };

  const navigateToPembelian = () => {
    router.push("/penawaran/abadi/detail-pembelian");
  };
  const isPaymentMethodSelected = selectedPaymentMethod || selectedPaymentMethod1 || selectedPaymentMethod2;

  return (
    <>
      <div className="hidden md:block ">
        <section className="bg-graysy-4 md:sticky top-32">
          <div className="md:mt-36">
            <div className="bg-white shadow rounded-md border lg:mt-1 md:mt-6 text-lg py-4 md:px-8 md:py-8">
              <p className="text-[#4F4F4F] pb-3 md:text-xl font-semibold leading-8">
                Pilih Metode Pembayaran
              </p>
              <hr className=" border border-[#E0E0E0]" />
              <p className="pt-6 text-sm font-normal leading-6">
                Pilih Metode Pembayaran
              </p>
              <div className="flex flex-col">
                <div>
                  <div
                    className="flex pt-4 items-center justify-between cursor-pointer"
                    onClick={() => {
                      setSeeMore(!seeMore);
                    }}
                  >
                    <p className="text-[#4D4D4D] text-sm font-bold leading-6">
                      Transfer Virtual Account
                    </p>
                    <ChevronDown
                      className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${
                        seeMore ? "rotate-180" : ""
                      }`}
                      onClick={() => {
                        setSeeMore(!seeMore);
                      }}
                    />
                  </div>
                  {seeMore && (
                    <div className=" pt-4">
                      <div className="flex justify-between space-x-3">
                        <label htmlFor="paymentMethod1">
                          <div className="flex items-center">
                            <img src="/icon/bank-cimb.svg" alt="bank" />
                            <span className="px-3 font-normal text-sm leading-6">
                              CIMB Niaga Virtual Account
                            </span>
                          </div>
                        </label>
                        <input
                          type="radio"
                          id="paymentMethod1"
                          name="paymentMethod"
                          onChange={() => setSelectedPaymentMethod("CIMB")}
                          checked={selectedPaymentMethod === "CIMB"}
                        />
                      </div>
                      <div className="flex justify-between pt-2">
                        <label htmlFor="paymentMethod1">
                          <div className="flex items-center">
                            <img src="/icon/mandiri-va.svg" alt="bank" />
                            <span className="px-3 font-normal text-sm leading-6">
                              Mandiri Virtual Account
                            </span>
                          </div>
                        </label>
                        <input
                          type="radio"
                          id="paymentMethod2"
                          name="paymentMethod"
                          onChange={() => setSelectedPaymentMethod1("Mandiri")}
                          checked={selectedPaymentMethod1 === "Mandiri"}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col">
                <div>
                  <div
                    className="flex pt-4 items-center justify-between cursor-pointer"
                    onClick={() => {
                      setSeeMore1(!seeMore1);
                    }}
                  >
                    <p className="text-[#4D4D4D] text-sm font-bold leading-6">
                      Transfer Bank (Verifikasi Manual)
                    </p>
                    <ChevronDown
                      className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${
                        seeMore1 ? "rotate-180" : ""
                      }`}
                      onClick={() => {
                        setSeeMore1(!seeMore1);
                      }}
                    />
                  </div>
                  {seeMore1 && (
                    <div className=" pt-4">
                      <div className="flex justify-between space-x-3">
                        <label htmlFor="paymentMethod4">
                          <div className="flex items-center">
                            <img src="/icon/bank-cimb.svg" alt="bank" />
                            <span className="pl-3 font-normal text-sm leading-6">
                              CIMB Niaga
                            </span>
                          </div>
                        </label>
                        <input
                          type="radio"
                          id="paymentMethod4"
                          name="paymentMethod4"
                          onChange={() => setSelectedPaymentMethod2("Mandiri")}
                          checked={selectedPaymentMethod2 === "Mandiri"}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="pt-6">
              <button
          className={`border w-full text-white bg-[#1E50AF] p-2 rounded-md md:text-lg text-base font-medium leading-7 flex justify-center ${!isPaymentMethodSelected ? 'cursor-not-allowed opacity-50' : ''}`}
          onClick={isPaymentMethodSelected ? openModal : undefined}
          disabled={!isPaymentMethodSelected}
        >
                  <CheckCircle />
                  <span className="pl-2">Bayar</span>
                </button>
              </div>
            </div>
          </div>
          {isModalOpen && <ModalPembelian onClose={closeModal} />}
        </section>
      </div>

      {/* MOBILE CTA */}
      <section className="fixed bottom-0 left-0 w-screen z-40 md:hidden">
        <div className="bg-white shadow p-4 gap-4 items-center justify-center">
          {" "}
          {/* Increased padding for larger size */}
          <p>asasas</p>
          <button
            target="_blank"
            fullWidth
            icon={
              <Image
                alt="WA"
                className="lg:flex"
                src="/icons/whatsapp-2.svg"
                width={24} // Set the desired width
                height={24} // Set the desired height
              />
            }
            className="items-center rounded-md shadow md:text-sm lg:text-base flex flex-row-reverse"
            color="success"
            title="Minta Detail"
          />
        </div>
      </section>
    </>
  );
}
