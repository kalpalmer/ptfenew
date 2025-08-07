import CardEquityPembelian from "libs/components/card/CardEquityPortfolio";
import { useRouter } from "next/navigation";
import { useState } from "react";
const data = [
  {
    history: "Pembagian hasil",
    date: "20/2/2021",
    nominal: "IDR 90,000",
  },
];

const SectionRiwayatDividenPortfolio = () => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 md:ml-6 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4F4F4F] font-semibold text-xl leading-8">
            Riwayat Bagi Hasil
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
          <div className="pt-4 ">
            {data.map((item, index) => (
              <div key={index} className="mb-4">
                <CardEquityPembelian item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionRiwayatDividenPortfolio;
