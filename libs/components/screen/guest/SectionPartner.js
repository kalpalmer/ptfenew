import { bank, ecosystem, partner } from "@/models";
import React from "react";

export default function SectionPartner() {
  return (
    <section>
      <div className="max-w-7xl mx-auto md:mt-[38px] mt-3 md:mb-16">
        <h1 className="text-[#333333] font-semibold md:text-[33px] text-center leading-[53px]">
          Partner Kami
        </h1>
        <div className="flex justify-center md:gap-4 gap-2 md:mt-8 mt-4">
          {bank?.map((e, i) => (
            <div key={i} className="px-4 py-4">
              <img src={e.image} />
            </div>
          ))}
        </div>
        <div className="flex justify-center md:gap-4 gap-2">
          {ecosystem?.map((e, i) => (
            <div key={i} className="px-4 py-4">
              <img src={e.image} />
            </div>
          ))}
        </div>
        <div className="flex justify-center md:gap-4 md:px-[68px] gap-2">
          {partner?.map((e, i) => (
            <div key={i} className="px-4 py-4">
              <img src={e.image} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
