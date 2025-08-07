import React from "react";

export default function SectionExplanation() {
  return (
    <section className="bg-[#4072D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center py-8 md:py-12 gap-8">
          <div className="md:w-1/2">
            <img
              src="/illustration/propertreee.svg"
              alt="Ilustrasi Propertree"
              className="w-full h-auto max-w-md mx-auto"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <p className="text-white text-2xl md:text-3xl font-semibold leading-snug">
              Apa itu Propertree?
            </p>
            <p className="text-white text-base font-normal leading-relaxed mt-4">
              Propertree adalah perusahaan teknologi finansial yang melayani
              pendanaan proyek properti yang menghubungkan Mitra Developer
              dengan masyarakat secara digital. Kami melakukan digitalisasi
              inklusi pada pendanaan properti yang padat modal menjadi ritel
              yang lebih terjangkau bagi pendana.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}