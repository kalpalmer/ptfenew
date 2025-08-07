import { misi, misi1 } from "models";
import React from "react";

export default function SectionMisi() {
  const allMisi = [...misi, ...misi1];

  return (
    <section className="bg-[#F2F8FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <p className="text-black text-2xl md:text-3xl text-center font-semibold leading-snug mb-8 md:mb-10">
          Misi Kami
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
          {allMisi.map((item, index) => (
            <div key={index} className="flex items-start">
              <span className="text-[#1E50AF] mr-3 mt-1">&#8226;</span>
              <p className="text-[#4F4F4F] text-base font-normal leading-7 flex-1">
                {item.lis}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}