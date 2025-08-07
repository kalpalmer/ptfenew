import ArrowAbove from "@assets/icon/AboveArrow";
import IconUpload from "@assets/icon/IconUpload";
import { useRouter } from "next/navigation";
import React from "react";

const SectionDetailSahamAgrio = ({
    saham,
    product,
    purchase,
    dividen,
    percentage,
    unit,
}) => {
    const router = useRouter();
    return (
        <section className="flex flex-col-reverse lg:w-10/12 md:flex-row md:ml-6 lg:h-auto md:mt-12  rounded p-4 md:py-0 py-4 mt-8">
            <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg pb-6">
                <div className="px-6 pb-2  pt-6 flex justify-between">
                    <p className="text-black font-semibold md:text-xl text-lg leading-8">
                        {saham}
                    </p>
                    <p className="text-[#4F4F4F] text-base  leading-8 font-normal">
                        Return
                    </p>
                </div>
                <div className="px-6 pb-6 flex justify-between">
                    <p className="text-[#828282] font-semibold text-base leading-7">
                        {product}
                    </p>
                    <p className="text-[#27AE60] flex justify-between font-normal text-base leading-7">
                        <span style={{ display: "flex", alignItems: "center" }}>
                            <ArrowAbove />
                        </span>
                        {percentage}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 grid-cols-1  px-6 pb-6">
                    <div className="border p-4 rounded-md">
                        <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                            Nilai Portofolio
                        </p>
                        <p className="text-black md:text-lg font-normal leading-7 pt-2">
                            <span className="text-[#BDBDBD]">IDR</span> {purchase}
                        </p>
                    </div>
                    <div className="border p-4 rounded-md">
                        <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                            Total Dividen
                        </p>
                        <p className="text-black md:text-lg font-normal leading-7 pt-2">
                            <span className="text-[#BDBDBD]">IDR</span> {dividen}
                        </p>
                    </div>
                    <div className="border p-4 rounded-md">
                        <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                            Total Unit
                        </p>
                        <p className="text-black md:text-lg font-normal leading-7 pt-2">
                            {unit}
                        </p>
                    </div>
                </div>
                <div className="relative flex items-center justify-end px-6">
                    <button className="border-[#1E50AF] border text-[#1E50AF] p-2 rounded-md md:text-lg text-babase font-medium leading-7 flex items-center">
                        <IconUpload className="mr-2 h-5 w-5" />
                        <span className="pl-1">Laporan Keuangan</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SectionDetailSahamAgrio;
