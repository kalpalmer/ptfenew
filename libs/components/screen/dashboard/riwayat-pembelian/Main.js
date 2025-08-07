"use client";

import LeftSectionRevamp from "../LeftSectionRevamp";
import Navbar from "../Navbar";
import SectionRiwayatPembelian from "./SecionRiwayatPembelian";

export default function MainDashboardHistory() {

    return (
        <section className="bg-[#F5F6F8] h-full">
            <title>Riwayat Pembelian | Propertree</title>
            <Navbar />
            <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
                <LeftSectionRevamp />
                <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
                    <SectionRiwayatPembelian
                    />
                </div>
            </div>
        </section>
    );
}
