import CardLisSaham from "@/libs/components/card/CardLisSaham";
import CardRiwayatPembelian from "@/libs/components/card/CardRiwayatPembelian";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const data = [
    {
        href: "/dashboard/purchase-history/propertree-group",
        company: "Propertree Group",
        date: "20/2/2021",
        nominal: "100,000",
        status: "Pembelian Berhasil",
    },
    {
        href: "/dashboard/purchase-history/roastkuy",
        date: "28/11/2022",
        company: "Roastkuy",
        nominal: "1,000,000",
        status: "Menunggu Pembayaran",
    },
    {
        href: "/dashboard/purchase-history/gethome",
        date: "13/8/2023",
        company: "Gethome",
        nominal: "100,000",
        status: "Pembelian Dibatalkan",
    },
    {
        href: "/dashboard/purchase-history/kdp",
        company: "KDP",
        date: "22/1/2023",
        nominal: "100,000",
        status: "Dibatalkan",
    },
    {
        href: "/dashboard/purchase-history/rilex",
        company: "Rilex",
        date: "1/12/2023",
        nominal: "100,000",
        status: "Pembayaran Telah Diterima",
    },
    {
        href: "/dashboard/purchase-history/agrio",
        company: "Agrio",
        date: "1/12/2023",
        nominal: "100,000",
        status: "Menunggu Pembayaran",
    },
];

const SectionRiwayatPembelian = () => {

    const router = useRouter();
    const [showAll, setShowAll] = useState(false);

    const dataToShow = showAll ? data : data.slice(0, 4);

    const handleToggleShowAll = () => {
        setShowAll(!showAll);
    };

    return (
        <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-12 md:ml-8 rounded p-4 md:py-0 py-4">
            <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
                <div className="p-6 flex flex-col space-y-4">
                    <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
                        Riwayat Pembelian
                    </p>
                    <hr className="border border-[#F2F2F2] w-full" />
                </div>
                <div className="md:px-6 px-6 rounded-lg pt-2 pb-6 space-y-4">
                    {dataToShow.map((item, index) => (
                        <div key={index} className="mb-4">
                            <CardLisSaham item={item} />
                        </div>
                    ))}
                    {data.length > 4 && (
                        <div className="py-4 justify-center flex">
                            <button
                                onClick={handleToggleShowAll}
                                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#4072D6]"
                            >
                                {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default SectionRiwayatPembelian;
