import { useRouter } from "next/navigation";
import React from "react";

const SectionTotal = () => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 md:ml-8 rounded p-4 md:py-0 py-2  ">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className="bg-no-repeat bg-cover bg-center bg-white rounded">
          <div className="grid shadow-md rounded-lg grid-cols-1 md:grid-cols-2">
            <div className="p-4 justify-center rounded-lg h-[130px] flex flex-col space-y-4">
              <div className="lg:w-[480px]  flex items-center flex-row">

                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-base leading-6">
                      Total Keuntungan Diterima
                    </p>
                    <img
                      alt="icon"
                      src="/icon/Exclamation.svg"
                      className="w-4"
                    />
                  </div>
                  <p className="text-[#1E50AF] pt-1 text-xl leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 justify-center rounded-lg h-[130px] flex flex-col space-y-4">
              <div className="  lg:w-[480px] flex items-center flex-row">
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-base leading-6">
                      Total Penarikan Dilakukan
                    </p>
                    <img
                      alt="icon"
                      src="/icon/Exclamation.svg"
                      className="w-4"
                    />
                  </div>
                  <p className="text-[#1E50AF] pt-1 text-xl leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* RIGHT SECTION */}


    </section>
  );
};

export default SectionTotal;
