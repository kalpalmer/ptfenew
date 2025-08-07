import React from "react";

export default function SectionBanner() {
  return (
    <section
      style={{ background: "linear-gradient(to right, #1E50AF, #0C47BE)" }}
    >
      <div className="w-full">
        <div className="
          max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row 
          items-center gap-8 py-20 md:py-24 min-h-[500px]
        ">
          <div className="md:w-1/2 lg:flex-1 text-center md:text-left">
            <h1 className="text-white text-4xl sm:text-5xl lg:text-[64px] font-bold leading-tight lg:leading-[70px]">
              Inovasi Teknologi untuk Memudahkan Investasi
            </h1>
            <p className="text-xl font-normal leading-relaxed text-gray-200 mt-6 mb-10 max-w-xl mx-auto md:mx-0">
              Nikmati Kemudahan Berinovasi
            </p>
            <div className="inline-flex flex-col bg-white rounded-lg p-3">
              <p className="text-black text-sm font-semibold leading-6 mb-2">
                Supported by:
              </p>
              <div className="flex items-center gap-x-4">
                <img src="/logo/kominfo.svg" alt="Kominfo Logo" className="h-6" />
                <img src="/logo/aludi.svg" alt="Aludi Logo" className="h-6" />
                <img src="/logo/iso.svg" alt="ISO Logo" className="h-6" />
              </div>
            </div>
          </div>
          <div className="hidden md:block md:w-1/2 lg:flex-1">
            <img
              src="/illustration/woman.svg"
              alt="Ilustrasi investasi"
              className="w-full h-auto max-w-md lg:max-w-lg mx-auto"
            />
          </div> 
        </div>
      </div>
    </section>
  );
}