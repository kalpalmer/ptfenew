import { nilai } from "models";
import React from "react";

export default function SectionNilai() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-black font-bold leading-snug text-2xl md:text-3xl text-center">
          Nilai Perusahaan
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mt-12">
          {nilai?.map((item, index) => (
            <div
              className="relative rounded-lg bg-white shadow-lg border p-6 flex flex-col"
              key={index}
            >
              <div className="flex items-start gap-4">
                <img src={item.image} className="pt-2 w-16 h-16 flex-shrink-0" />
                <div className="flex-grow">
                  <p className="text-black font-semibold text-xl">
                    {item.title}
                  </p>
                  <p className="text-[#4F4F4F] font-normal mt-2 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}