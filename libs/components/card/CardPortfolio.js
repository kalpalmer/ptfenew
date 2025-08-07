import React from "react";
import Link from 'next/link';

const CardPortfolio = ({ item }) => {
    const isIncomeZero = parseFloat(item.income) === 0;
    return (
        <div className=" justify-center rounded-lg flex flex-col space-y-4">
            <div className="rounded-md p-4 border border-[#F2F2F2]">
                <div className="grid md:grid-cols-2">
                    <p className="text-black font-semibold text-base leading-6">{item.porto}</p>
                    <p className="text-[#828282] text-sm leading-6 font-normal">Pendapatan</p>
                </div>
                <p className={`${item?.status === "Pendanaan Aktif"
                    ? "bg-[#1E50AF] text-white"
                    : item?.status === "Pendanaan Selesai"
                        ? "text-white bg-[#27AE60]"
                        : item?.status === "Pembayaran Telah Diterima"
                            ? "text-white bg-[#F2C94C]"
                            : item?.status === "Pembelian Dibatalkan"
                                ? "text-white bg-[#EB5757]"
                                : "text-white bg-[#EB5757]"
                    } font-normal text-sm leading-6 w-max px-2 ml-auto rounded-lg`}>
                    {item.status}
                </p>
                <div className="grid md:grid-cols-2">
                    <p className="text-sm text-[#828282] font-normal leading-6">
                        {item.date} |
                        <span className={`${item?.jenis === "Utang"
                            ? "text-[#1E50AF]"
                            : item?.jenis === "Equity"
                                ? "text-[#0ACF83]"
                                : ""
                            } font-normal text-sm leading-6 w-max px-2  rounded-lg`}>
                            {item.jenis}
                        </span>
                    </p>
                    <p className={`text-sm leading-6 font-semibold pt-2 ${isIncomeZero ? 'text-black' : 'text-[#27AE60]'}`}>
                        IDR {item.income}
                    </p>
                </div>

                <p className="font-bold text-[#4F4F4F] md:text-base text-sm ">{item.company}</p>
                <p className="text-[#4F4F4F] text-sm leading-6 font-normal pt-5">Nilai Portofolio</p>
                <div className="flex justify-between">
                    <p className="text-black text-sm leading-6 font-semibold pt-2">
                        IDR {item.price}
                    </p>
                    <p className="text-[#1E50AF] font-semibold text-sm leading-6">
                        <a href={item.href}>Lihat Detail {'>'}</a>
                    </p>

                </div>

            </div>

        </div >
    );
};

export default CardPortfolio;