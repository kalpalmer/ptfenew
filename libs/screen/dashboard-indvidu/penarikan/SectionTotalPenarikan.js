import React from "react";

export default function SectionTotalPenarikan() {
  return (
    <section>
      <div className=" bg-white shadow-400  mt-4 border md:rounded-lg">
        <div className="grid rounded-lg grid-cols-1 md:grid-cols-2">
          <div className="p-4 justify-center rounded-lg  flex flex-col space-y-4">
            <div className="lg:w-[480px]  flex items-center flex-row">
              <div className="pl-4 flex flex-col">
                <div className="items-center flex flex-row gap-1">
                  <p className="text-[#4F4F4F] font-normal md:text-base text-sm leading-6">
                    Total Keuntungan Diterima
                  </p>
                  <img alt="icon" src="/icon/Exclamation.svg" className="w-4" />
                </div>
                <p className="text-[#1E50AF] pt-1 md:text-xl text-base leading-7 font-semibold">
                  <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 justify-center rounded-lg flex flex-col space-y-4">
            <div className="  lg:w-[480px] flex items-center flex-row">
              <div className="pl-4 flex flex-col">
                <div className="items-center flex flex-row gap-1">
                  <p className="text-[#4F4F4F] font-normal md:text-base text-sm leading-6">
                    Total Penarikan Dilakukan
                  </p>
                  <img alt="icon" src="/icon/Exclamation.svg" className="w-4" />
                </div>
                <p className="text-[#1E50AF] pt-1 md:text-xl text-base leading-7 font-semibold">
                  <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
