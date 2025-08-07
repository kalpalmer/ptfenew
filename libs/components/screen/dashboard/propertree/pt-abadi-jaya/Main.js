"use client";

import LeftSectionRevamp from "../../LeftSectionRevamp";
import Navbar from "../../Navbar";
import SectionDetailSahamPortfolio from "../pt-cakrawala-mega/SectionSahamPortfolio";
import SectionDetailSaham from "./SectionDetailSaham";
import SectionRiwayatDividenPortfolio from "./SectionRiwayatDividen";

export default function DetailPortfolioCakrawala() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>PT Abadi Jaya | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col  w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionDetailSahamPortfolio

            saham="PT Abadi Jaya"
            product="CMIH-OBG1-2021"
            purchase="2,250,000"
            income="90,000"
            percentage="0,50%"
          />
          <SectionRiwayatDividenPortfolio />
        </div>
      </div>
    </section>
  );
}
