import Link from "next/link";
import React from "react";

const LoadingBar = ({ percent }) => {
  return (
    <div className="relative pt-1">
      <div className="flex h-2 mb-4 overflow-hidden text-xs bg-[#F2F2F2] rounded">
        <div
          style={{ width: `${percent}%` }}
          className="flex flex-col text-center whitespace-nowrap rounded-8 text-white justify-center bg-[#1E50AF]"
        ></div>
      </div>
    </div>
  );
};

const CardPendanaan = ({ item }) => {
  return (
    <Link href={item.href || ""}>
      <div className="rounded-md h-full w-full border border-[#E2E8F0] cursor-pointer flex flex-col hover:shadow-lg transition-shadow duration-200">
        <div className="relative">
          <p className="bg-[#1E50AF] absolute text-white px-2 py-1 leading-6 rounded-3xl font-normal text-xs md:text-sm m-3">
            {item.status}
          </p>
          <img
            alt={item.alt}
            src={item.image}
            loading="lazy"
            className="rounded-t-md bg-center bg-cover w-full h-48 object-cover"
          />
        </div>
        <div className="flex flex-col flex-grow p-4">
          <div className="flex-grow">
            <p className="text-[#4D4D4D] md:text-base text-sm leading-7 font-semibold">
              {item.nama_penawaran}
            </p>
            <p className="text-[#828282] md:text-base text-sm font-semibold leading-7">
              {item.kode_penawaran}
            </p>
          </div>
          <div className="mt-3">
            <div>
              <LoadingBar percent={item.percent} />
            </div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row items-center gap-1">
                <img alt="time" src="/icon/icon-time-new.svg" className="w-5" />

                <p
                  className={`${
                    item?.time === "Pendanaan Selesai"
                      ? "text-black"
                      : "text-[#EB5757]"
                  } text-sm leading-6 font-normal`}
                >
                  {item.time}
                </p>
              </div>
              <p className="text-black text-sm md:text-base font-medium">
                {item.percent}%
              </p>
            </div>
          </div>
          <div className="flex flex-col space-y-1 mt-2">
            <div className="flex flex-row justify-between pt-2">
              <p className="text-[#828282] font-normal leading-6 text-sm">
                Dana Terkumpul
              </p>
              <p className="text-[#828282] font-normal leading-6 text-sm">
                Dana Dibutuhkan
              </p>
            </div>
            <div className="flex flex-row justify-between">
              <p className="text-black font-bold text-sm leading-6">
                IDR {item.dana_terkumpul}
              </p>
              <p className="text-black leading-6 font-bold text-sm">
                IDR {item.dana_dibutuhkan}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardPendanaan;