import { CardInvestasi, CardMenu } from "@/libs/components/card/CardMenu";
import { investasi } from "@/models";
import React from "react";

export default function SectionKeuntungan() {
  return (
    <section className="bg-[#FBFCFE]">
      <div className=" max-w-7xl mx-auto">
        <h1 className="text-[#333333] text-center mt-16 text-2xl font-semibold leading-8">
          Investasi Properti Murah
        </h1>
        <h1 className="text-[#4F4F4F] text-center mt-4 text-xl font-normal leading-7">
          Cara mudah dan terjangkau untuk masyarakat <br />
          mendanai proyek properti.
        </h1>
        <div className="md:grid-cols-4 grid-cols-1 grid mt-8 mb-16">
        {investasi?.map((keuntungan) => (
            <div>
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
