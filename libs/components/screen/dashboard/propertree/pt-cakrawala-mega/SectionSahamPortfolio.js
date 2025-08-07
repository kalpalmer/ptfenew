import ArrowAbove from "@assets/icon/AboveArrow";
import { useRouter } from "next/navigation";
import React from "react";

const SectionDetailSahamPortfolio = ({
  saham,
  product,
  purchase,
  income,
  percentage,
}) => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row md:ml-6 lg:h-auto md:mt-12  rounded p-4 md:py-0 py-4 mt-8">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="px-6 pb-2  pt-4 flex justify-between">
          <p className="text-black font-semibold md:text-xl text-lg leading-8">
            {saham}
          </p>
          <p className="text-[#4F4F4F] text-base  leading-8 font-normal">
            Return
          </p>
        </div>
        <div className="px-6 pb-6 flex justify-between">
          <p className="text-[#828282] font-semibold text-base leading-7">
            {product}
          </p>
          <p className="text-[#27AE60] flex justify-between font-normal text-base leading-7">
            <span style={{ display: "flex", alignItems: "center" }}>
              <ArrowAbove />
            </span>
            {percentage}
          </p>
        </div>

        <div className="flex pb-4">
          {/* Portofolio 1 */}
          <div className="px-6  pt-4">
            <p className="text-[#4F4F4F] font-normal leading-6 md:text-base">
              Nilai Portofolio
            </p>
            <p className="text-[#1E50AF] md:text-base text-sm leading-7 font-normal pt-2">
              <span className="text-[#BDBDBD]">IDR</span> {purchase}
            </p>
          </div>

          {/* Portofolio 2 */}
          <div className="px-6 pb-2 pt-4 ml-4">
            <p className="text-[#4F4F4F] font-normal leading-6 md:text-base">
              Pendapatan
            </p>
            <p className="text-black md:text-base text-sm leading-7 font-normal pt-2">
              <span className="text-[#BDBDBD]">IDR</span> {income}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionDetailSahamPortfolio;
