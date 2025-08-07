import React from "react";
import Link from "next/link";
const CardRiwayatPembelian = ({ item}) => {
  const getColor = () => {
    if (item.src === "/icon/DropUp.svg") {
      return "text-[#27AE60]";
    } else if (item.src === "/icon/DropDownRed.svg") {
      return "text-[#EB5757]";
    } else if (item.src === "/icon/Circle.svg") {
      return "text-[#F2C94C]";
    }
    // Default color if none of the conditions match
    return "text-black";
  };
  return (
    <Link href={item.href}>
      <div className=" justify-center rounded-lg flex flex-col space-y-4">
        <div className="rounded-md p-4 border border-[#F2F2F2]">
          <div className="flex justify-between">
            <p className="text-black md:text-base text-sm font-semibold leading-7">
              {item.saham}
            </p>
            <p className="text-[#828282] md:text-base text-xs leading-6 font-normal">
              Harga Terakahir
            </p>
          </div>
          <div className="flex justify-between md:pt-3">
            <p className="text-[#828282] md:text-sm text-xs leading-6 font-normal">
              {item.company}
            </p>
            <div className="relative flex justify-between">
              <p className="text-black md:text-base text-xs font-semibold leading-7">
                {item.nominal}
              </p>
              <span className="inline-flex pl-1 items-center">
                <img className=" w-4 h-4 " src={item.src} alt={item.value} />
                <span
                  className={`md:text-sm text-xs pl-1 font-normal leading-6 ${getColor()}`}
                >
                  {item.value}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardRiwayatPembelian;
