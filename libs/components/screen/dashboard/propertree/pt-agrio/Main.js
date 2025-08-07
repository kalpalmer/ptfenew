"use client";

import LeftSectionRevamp from "../../LeftSectionRevamp";
import Navbar from "../../Navbar";
import SectionDetailSahamAgrio from "./SectionDetailSahamAgrio";
import SectionRiwayatAgrioPortfolio from "./SectionRiwayatAgrio";

export default function DetailPortfolioAgrio() {
    return (
        <section className="bg-[#F5F6F8] min-h-screen">
            <title>PT Agrio | Propertree</title>
            <Navbar />
            <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
                <LeftSectionRevamp />
                <div className="flex flex-col  w-full grow lg:grow-0 lg:ml-[290px]">
                    <SectionDetailSahamAgrio

                        saham="PT Agrio"
                        product="CMIH-OBG1-2021"
                        purchase="2,250,000"
                        dividen="4,500"
                        percentage="0,50%"
                        unit="150 Unit"
                    />
                    <SectionRiwayatAgrioPortfolio />
                </div>
            </div>
        </section>
    );
}
