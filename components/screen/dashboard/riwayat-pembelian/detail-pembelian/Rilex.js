"use client";
import CardRilex from "@/libs/components/card/CardRilex";
import CardCaraTransfer from "./SectionCara";

export default function DetailRilex() {
    return (
        <section className="bg-[#F5F6F8] min-h-screen">
            <title>Detail Pembelian | Propertree</title>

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
                    <CardRilex
                        transaksi="8870885155001879"
                        status="Pembayaran Telah Diterima"
                        bank="CIMB Niaga Virtual Account"
                        totalUnit="100"
                        totalInvestasi="100,000"
                        biayaAdmin="2,000"
                    />
                    <CardCaraTransfer />

                </div>
            </div>
        </section>
    );
}
