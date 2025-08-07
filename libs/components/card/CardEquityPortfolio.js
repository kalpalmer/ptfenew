import React from "react";
import Link from 'next/link';

const CardEquityPembelian = ({ item }) => {
    return (
        <div className=" justify-center rounded-lg flex flex-col space-y-4">
            <div className="rounded-md p-4 border border-[#F2F2F2]">
                <div className="flex justify-between">
                    <p className="text-black font-semibold md:text-base leading-6 text-sm">{item.history}</p>
                    <p className="text-[#828282]  font-normal leading-6 text-sm">Pendapatan</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-[#828282] leading-6 text-sm font-normal pt-1">{item.date}</p>
                    <p className="text-black text-sm font-semibold leading-6 ">{item.nominal}</p>
                </div>
            </div>

        </div>
    );
};

export default CardEquityPembelian;