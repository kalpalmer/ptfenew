import React from "react";

const SectionBanner = () => {
  return (
    <div className="mx-auto pt-16 md:pt-20 px-4">
      <div className="md:py-7 -mb-2">
        <div className="relative ">
          <img
            src="/illustration/financial_growth_coins_seedling.png"
            alt="carousel"
            className="rounded-xl h-60 xl:h-80 w-full lg:w-[1360px] object-cover !hidden md:!block"
          />
          <div className="absolute top-0 inset-0 mx-0.5 md:mx-0 rounded-xl bg-blue-500 bg-opacity-40">
            <h1 className="font-extrabold text-center mt-6 sm:mt-12 md:mt-20 xl:mt-28 text-sm sm:text-2xl md:text-3xl lg:text-4xl text-white">
              Investasi di propertree sangat mudah dan <br />
              menguntungkan, ayo mulai investasi
            </h1>
          </div>
          <img
            src="/illustration/financial_growth_coins_seedling.png"
            alt="carousel"
            className="rounded-xl pr-0.5 pl-0.5 h-full w-full md:!hidden object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default SectionBanner;
