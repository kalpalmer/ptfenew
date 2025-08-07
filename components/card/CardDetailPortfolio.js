import CardDetailPembelian from "@/libs/components/card/CardDetailPembelian";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "react-feather";
const CardDetailPortfolioSlug = ({
    saham,
    periode,
    investasi,
    lembar,
    total,
    totalInvestasi,
    admin,
}) => {
    const [seeMore, setSeeMore] = useState(false);
    const totalInvestasiWithAdmin = totalInvestasi + admin;
    return (
        <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-12  rounded p-4 md:py-0 py-4 mt-8">
            <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
                <div className="p-6 flex flex-col space-y-4">
                    <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
                        Detail Pembelian
                    </p>
                </div>
                <div className="ml-6 pb-6">
                    <p className="text-[#828282] text-sm leading-6 font-normal">
                        Nama Saham
                    </p>
                    <p className="font-bold leading-6 md:text-base text-sm pt-1 text-[#4F4F4F]">
                        {saham}
                    </p>
                </div>
                <div className="ml-6 pb-6">
                    <p className="text-[#828282] text-sm leading-6 font-normal">
                        Periode Dividen
                    </p>
                    <p className="font-bold leading-6 md:text-base text-sm pt-1 text-[#4F4F4F]">
                        {periode}
                    </p>
                </div>
                <div className="ml-6 pb-6">
                    <p className="text-[#828282] text-sm leading-6 font-normal">
                        Jenis Investasi
                    </p>
                    <p className="font-bold leading-6 md:text-base text-sm pt-1 text-[#4F4F4F]">
                        {investasi}
                    </p>
                </div>
                <div className="mx-7 pb-6 ">
                    <div className="flex flex-col">
                        <div>
                            <div
                                className="flex bg-[#F2F8FD] rounded py-2 px-2 items-center justify-between cursor-pointer"
                                onClick={() => {
                                    setSeeMore(!seeMore);
                                }}
                            >
                                <p className="md:text-base p;-2 leading-6 font-bold text-[#4D4D4D] ">Detail Pembayaran</p>
                                <ChevronDown
                                    className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${seeMore ? 'rotate-180' : ''}`}
                                    onClick={() => {
                                        setSeeMore(!seeMore);
                                    }}
                                />
                            </div>
                            {seeMore && (
                                <div className="space-y-4 pt-6">
                                    <div className="flex">
                                        <p className="text-[#828282] font-normal text-sm leading-6">
                                            Harga Per Lembar
                                        </p>
                                        <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                                            {lembar}
                                        </p>
                                    </div>
                                    <div className="flex">
                                        <p className="text-[#828282] font-normal text-sm leading-6">
                                            Total Unit yang Dibeli
                                        </p>
                                        <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                                            {total}
                                        </p>
                                    </div>
                                    <div className="flex">
                                        <p className="text-[#828282] font-normal text-sm leading-6">
                                            Total Investasi
                                        </p>
                                        <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                                            {totalInvestasi}
                                        </p>
                                    </div>
                                    <div className="flex">
                                        <p className="text-[#828282] font-normal text-sm leading-6">
                                            Biaya Admin
                                        </p>
                                        <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                                            {admin}
                                        </p>
                                    </div>
                                    <hr className="border bg-[#E0E0E0] w-full" />
                                    <div className="flex">
                                        <p className="text-[#4F4F4F] font-normal text-base leading-7">Total Pembayaran</p>
                                        <p className="text-[#4F4F4F] text-xl leading-8 font-semibold ml-auto">
                                            IDR 102,000
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CardDetailPortfolioSlug;
