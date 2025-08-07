"use client";

import CardRiwayatPembelian from "@/libs/components/card/CardRiwayatPembelian";
import LeftSectionRevamp from "../../LeftSectionRevamp";
import Navbar from "../../Navbar";
import CardDetailPembelianSlug from "@/libs/components/card/CardDetailPembelian";

export default function DetailPropertreeGroup() {
    return (
        <section className="bg-[#F5F6F8] min-h-screen">
            <title>Detail Riwayat Pembelian | Propertree</title>

            <div className=" gap-2 py-12 lg:py-[70px]">
                <div className="lg:flex lg:items-center">
                    <img
                        src="/logo/logopropertree.png"
                        loading="lazy"
                        className="w-[160px]  h-[26px] md:h-max lg:w-[200px] py-2 cursor-pointer mx-auto"
                        onClick={() => router.push("/")}
                    />
                </div>{" "}
                <div className="flex flex-col md:items-center w-full grow lg:grow-0 ">
                    <CardDetailPembelianSlug
                        transaksi="8870885155001879"
                        status="Pembelian Berhasil"
                        bank="Bank CIMB Niaga"
                        totalUnit="100"
                        totalInvestasi="100,000"
                        biayaAdmin="2,000"
                    />
                </div>
            </div>
        </section>
    );
}
