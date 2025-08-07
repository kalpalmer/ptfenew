import { useRouter } from "next/navigation";
import React from "react";

const SectionSaldoPenerbit = () => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-8 md:mb-4 md:ml-8 rounded p-4 md:py-0 py-2">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className=" bg-white rounded">
          <div className="grid shadow-md rounded-lg grid-cols-2">
            <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col space-y-4">
              <div className="lg:w-[480px] flex items-center flex-row">
                <span className="py-2 text-white text-center font-semibold">
                  <img alt="icon" src="/icon/saldoPenarikan.svg" />
                </span>
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                      Saldo Penerbit
                    </p>
             
                  </div>
                  <p className="text-[#4072D6] text-base leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 5.000.000
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col space-y-4">
              <div className="  lg:w-[480px] flex items-center flex-row">
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                      Saldo Tertahan
                    </p>
                    <img
                      alt="icon"
                      src="/icon/Exclamation.svg"
                      className="w-4"
                    />
                  </div>
                  <p className="text-[#4072D6] text-base leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSaldoPenerbit;
