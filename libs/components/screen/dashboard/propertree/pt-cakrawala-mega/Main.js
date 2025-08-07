"use client";

import CardDetailPortfolioSlug from "@/libs/components/card/CardDetailPortfolio";
import LeftSectionRevamp from "../../LeftSectionRevamp";
import Navbar from "../../Navbar";
import SectionTotal from "../../withdraw/SectionTotal";
import SectionDetailSahamPortfolio from "./SectionSahamPortfolio";
import SectionRiwayatDividenPortfolio from "../pt-abadi-jaya/SectionRiwayatDividen";
import SectionDividenEmpty from "./SectionDividen";
import SectionDetailSaham from "../pt-abadi-jaya/SectionDetailSaham";

export default function DetailPortfolioUtang() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>PT Cakrawala Mega | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col  w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionDetailSaham

            saham="PT Cakrawala Mega"
            product="PRPT"
            purchase="1,250,000"
            dividen="0"
            unit="150 Unit"
            percentage="0,50%"
          />
          <SectionDividenEmpty />

        </div>
      </div>
    </section>
  );
}
