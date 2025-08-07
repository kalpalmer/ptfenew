"use client";

import { useState } from "react";
import Navbar from "../../Navbar";
import LeftSectionMarket from "../../LeftSectionMarket";
import SectionBannerBeli from "../beli-unit/SectionBannerBeli";
import SectionLisSaham from "../beli-unit/SectionLisSaham";
import SectionDetailPriceJual from "./SectionPriceJual";
import SectionLisJual from "./SectionLisJual";

export default function MainDashboardJual() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>Jual Unit | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionMarket />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionDetailPriceJual />
          <SectionLisJual />
        </div>
      </div>
    </section>
  );
}
