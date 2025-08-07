"use client";

import LeftSectionRevamp from "../../../LeftSectionMarket";
import Navbar from "../../../Navbar";
import SectionDetailChart from "./SectionDetailChart";

export default function MainChartBeliUnit() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>PT Abadi Jaya | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionDetailChart />
        </div>
      </div>
    </section>
  );
}
