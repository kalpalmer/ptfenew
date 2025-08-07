import React from "react";

export default function SectionTotalPortfolio() {
  return (
    <section>
      <div className="flex flex-wrap md:mt-8 mt-4 gap-4">
        {/* Total Portofolio */}
        <div className="bg-white shadow-400 md:w-[545px] py-[18px] px-4 h-full w-full border md:rounded-lg">
          <div className="lg:w-[480px] flex items-center flex-row">
            <span className="py-2 text-white text-center font-semibold">
              <img alt="icon" src="/icon/Coin.svg" />
            </span>
            <div className="pl-4 flex flex-col">
              <div className="items-center flex flex-row gap-1">
                <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                  Total Portofolio
                </p>
                <img alt="icon" src="/icon/Exclamation.svg" className="w-4" />
              </div>
              <p className="text-[#4072D6] text-base leading-7 font-semibold">
                <span className="text-[#BDBDBD]">IDR</span> 4,083,000
              </p>
            </div>
          </div>
        </div>

        {/* Total Aset */}
        <div className="bg-white shadow-400 h-full py-[18px] px-4 md:w-[395px] w-full border md:rounded-lg">
          <div className=" flex items-center flex-row">
            <span className="py-2 text-white text-center font-semibold">
              <img alt="icon" src="/icon/Coin.svg" />
            </span>
            <div className="pl-4 flex flex-col">
              <div className="items-center flex flex-row gap-1">
                <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                  Total Aset
                </p>
                <img alt="icon" src="/icon/Exclamation.svg" className="w-4" />
              </div>
              <p className="text-[#4072D6] text-base leading-7 font-semibold">
                <span className="text-[#BDBDBD]">IDR</span> 4,083,000
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
