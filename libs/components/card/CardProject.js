import Link from "next/link";
import React from "react";

const CardProject = ({ item }) => {
  return (
    <Link href={item.href}>
      <div className="rounded-2xl shadow-2xl cursor-pointer">
        <span className="absolute bg-[#4072D6] text-white px-2 py-1 rounded font-semibold text-xs md:text-sm m-3">
          {item.fund}
        </span>
        <img
          alt={item.alt}
          src={item.src}
          loading="lazy"
          className="rounded-t-2xl bg-center bg-cover w-full h-max md:h-[250px]"
        />
        <div className="bg-white rounded-b-2xl flex flex-col space-y-6 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-2 text-sm md:text-base">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-500">{item.location}</p>
            </div>
            <div className="bg-green-500 flex flex-col text-center px-3 py-2 rounded-md">
              <p className="font-light text-xs text-white">GRADE</p>
              <p className="font-semibold text-white text-2xl">A</p>
            </div>
          </div>
          <div className="grid grid-cols-2 items-center">
            <div className="flex flex-col font-light">
              <p className="text-xs md:text-base">Min Investasi</p>
              <p className="font-semibold text-black text-sm md:text-base">
                IDR {item.invest}
              </p>
            </div>
            <div className="flex flex-row items-center">
              <hr className="border w-10 rotate-90" />
              <div className="flex flex-col font-light">
                <p className="text-xs md:text-base">Terkumpul</p>
                <p className="font-semibold text-black text-sm md:text-base whitespace-nowrap">
                  IDR {item.collect}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <div>
              <hr className="border-4 border-gray-300 rounded-full w-full" />
              {/* <hr className="-mt-2  border-4 border-[#4072D6] rounded-full w-full" /> */}
            </div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row items-center gap-1">
                <img alt="time" src="/icon/icon-time.png" className="w-5" />
                <p className="text-black text-sm md:text-base font-medium">
                  Progress Pendanaan
                </p>
              </div>

              <p className="text-black text-sm md:text-base font-medium">
                {item.percent}%
              </p>
            </div>
          </div>
          <div className="flex flex-col space-y-1">
            <div className="flex flex-row justify-between">
              <p className="text-gray-400 text-xs md:text-base font-medium">
                Dana yang dibutuhkan
              </p>
              <p className="text-black text-sm md:text-base font-medium">
                IDR {item.dana}
              </p>
            </div>
            <div className="flex flex-row justify-between">
              <p className="text-gray-400 text-xs md:text-base font-medium">
                Estimasi ROI Per Tahun
              </p>
              <p className="text-black text-sm md:text-base font-medium">
                {item.roi}%
              </p>
            </div>
          </div>
          <hr className="border border-gray-300 rounded-full w-full" />
          <div className="flex flex=row items-center gap-4 mx-auto">
            <span className="bg-gray-300 px-2 py-1 rounded-full text-center font-semibold text-gray-600 text-sm md:text-base">
              {item.category}
            </span>
            <span className="bg-gray-300 w-3 h-3 rounded-full mx-auto px-0"></span>
            <div className="flex flex-row items-center gap-2 whitespace-nowrap">
              <img alt="date" src="/icon/icon_calendar.svg" className="w-5" />
              <p className="font-semibold text-gray-600 text-xs md:text-sm">
                Durasi {item.duration}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardProject;
