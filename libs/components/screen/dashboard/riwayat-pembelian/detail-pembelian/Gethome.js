"use client";

import CardRiwayatPembelian from "@/libs/components/card/CardRiwayatPembelian";
import LeftSectionRevamp from "../../LeftSectionRevamp";
import Navbar from "../../Navbar";
import CardDetailPembelianSlug from "@/libs/components/card/CardDetailPembelian";
import CardRoastkuy from "@/libs/components/card/CardRoastkuy";
import CardCaraTransfer from "./SectionCara";
import CardGethome from "@/libs/components/card/CardGethome";

export default function DetailGethome() {
    return (
        <section className="bg-[#F5F6F8] min-h-screen">
            <title>Detail Riwayat Pembelian | Propertree</title>

            <div className=" gap-2 py-12 lg:py-[70px]">
                <div className="lg:flex lg:items-center">
                    <img
                        src="/logo/logopropertree.png"
                        loading="lazy"
                        className="w-[160px]  h-[40px] md:h-max lg:w-[200px] py-2 cursor-pointer mx-auto"
                        onClick={() => router.push("/")}
                    />
                </div>{" "}
                <div className="flex flex-col md:items-center w-full grow lg:grow-0 ">
                    <CardGethome
                        transaksi="8870885155001879"
                        status="Pembelian Dibatalkan"
                        bank="CIMB Niaga Virtual Account"
                        totalUnit="100"
                        totalInvestasi="100,000"
                        biayaAdmin="2,000"
                        time="24:00:00"
                    />
                </div>
            </div>
        </section>
    );
}
