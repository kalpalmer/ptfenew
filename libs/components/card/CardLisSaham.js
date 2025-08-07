import React from "react";
import Link from 'next/link';

const CardLisSaham = ({ item }) => {
    return (
        <div className=" justify-center rounded-lg flex flex-col space-y-4">
            <div className="rounded-md p-4 border border-[#F2F2F2]">
                <div className="flex justify-between">
                    <p className="text-sm text-[#828282] font-normal leading-6">{item.date}</p>
                    <p className={`${item?.status === "Pembelian Berhasil"
                        ? "bg-[#27AE60] text-white"
                        : item?.status === "Menunggu Pembayaran"
                            ? "text-white bg-[#F2C94C]"
                            : item?.status === "Pembayaran Telah Diterima"
                                ? "text-white bg-[#F2C94C]"
                                : item?.status === "Pembelian Dibatalkan"
                                    ? "text-white bg-[#EB5757]"
                                    : "text-white bg-[#EB5757]"
                        } font-normal text-sm leading-6 w-max px-2 mt-2 rounded-lg`}>
                        {item.status}
                    </p>
                </div>

                <p className="font-bold text-[#4F4F4F] md:text-base text-sm ">{item.company}</p>
                <p className="text-[#4F4F4F] text-sm leading-6 font-normal pt-5">Jumlah Penarikan</p>
                <div className="flex justify-between">
                    <p className="text-black text-sm leading-6 font-semibold pt-2">
                        IDR {item.nominal}
                    </p>
                    <p className="text-[#4072D6] hover:bg-[#F2F8FD] hover:rounded-lg p-1 px-2 font-semibold text-sm leading-6">
                        <a href={item.href}>Lihat Detail {'>'}</a>
                    </p>

                </div>

            </div>

        </div>
    );
};

export default CardLisSaham