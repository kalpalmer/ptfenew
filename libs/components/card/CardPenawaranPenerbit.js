import React from "react";
import Link from "next/link";

const CardPenawaranPenerbit = ({ item }) => {
  const isIncomeZero = parseFloat(item.income) === 0;
  return (
    <div className="justify-center rounded-lg flex flex-col space-y-4">
      <div className="rounded-md p-4 border flex border-[#F2F2F2]">
        <img src={item.image} width={100} height={84} className="rounded"/>
        <div className="md:flex md:justify-between grid grid-cols-1 w-full">
          <div>
            <p className="text-black font-semibold text-sm leading-6 pt-1 pl-3">{item.title}</p>
          </div>
          <div className="md:ml-auto px-3 pt-1">
            <p className="bg-[#1E50AF] rounded-[4px] text-sm leading-6 text-[#FEFEFE] px-1 font-normal">Penawaran Saham</p>
            <a className="mt-[26px] text-[#1E50AF] inline-flex text-sm leading-6 font-semibold md:ml-6" href={item.href}>Lihat Detail<img src="icon/Cheveron.svg" className="ml-2"/></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPenawaranPenerbit;
