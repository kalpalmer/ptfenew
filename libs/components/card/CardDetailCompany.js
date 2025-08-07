import React from "react";
import Link from "next/link";
const CardDetailCompany = ({ item }) => {
  return (
    <div className=" justify-center rounded-lg flex flex-col space-y-4">
      <div className="rounded-md p-4 border border-[#F2F2F2]">
        <div className="flex justify-between">
          <p className="text-black md:text-base font-semibold leading-7">
            {item.saham}
          </p>
          <p className="text-[#828282] text-sm leading-6 font-normal">
            Harga Terkahir
          </p>
        </div>
        <div className="flex justify-between pt-3">
          <p className="text-[#828282] text-sm leading-6 font-normal">
            {item.company}
          </p>
          <div className="relative">
            <p className="text-black text-base font-semibold leading-7 pl-2">
              {item.nominal}
              {/* <span className="absolute top-0 right-0 text-[#EB5757] font-normal text-sm">{item.value}</span> */}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetailCompany;
