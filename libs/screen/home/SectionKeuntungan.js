import { CardInvestasi } from "libs/components/card/CardMenu";
import { investasi } from "models";
import React from "react";

export default function SectionKeuntungan() {
  return (
    <section className="bg-[#FBFCFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <h1 className="text-[#333333] text-center md:text-2xl text-xl font-semibold leading-8">
          Investasi Properti Murah
        </h1>
        <h1 className="text-[#4F4F4F] text-center mt-4 md:text-xl text-base font-normal leading-7 max-w-lg mx-auto">
          Cara mudah dan terjangkau untuk masyarakat mendanai proyek properti.
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-8">
          {investasi?.map((keuntungan) => (
            <div key={keuntungan.title}>
              <CardInvestasi
                title={keuntungan.title}
                total={keuntungan.total}
                image={keuntungan.image}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
