import { langkahKerjasama } from "models";
import React from "react";

export default function SectionLangkah() {
  return (
    <section className="bg-[#1E50AF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-white text-2xl md:text-3xl font-semibold leading-tight text-center mb-8 md:mb-10">
          Bagaimana Mekanisme Kerjasama dengan Propertree.id
        </h1>
        <div className="space-y-4">
          {langkahKerjasama?.map((item, index) => (
            <div key={index} className="flex items-start space-x-4">
              <span className="text-white text-lg font-semibold leading-7 pt-px">{index + 1}.</span>
              <p className="text-white text-base font-normal leading-7">{item.langkah}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}