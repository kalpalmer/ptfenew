import React from "react";

const SectionBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-8">
      <div className="relative">
        <img
          src="/illustration/financial_growth_coins_seedling.png"
          alt="carousel"
          className="rounded-xl w-full h-48 sm:h-60 lg:h-80 object-cover"
        />
        <div className="absolute inset-0 rounded-xl bg-blue-500 bg-opacity-40 flex items-center justify-center p-4">
          <h1 className="font-extrabold text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white leading-snug">
            Investasi di propertree sangat mudah dan <br />
            menguntungkan, ayo mulai investasi
          </h1>
        </div>
      </div>
    </div>
  );
};

export default SectionBanner;