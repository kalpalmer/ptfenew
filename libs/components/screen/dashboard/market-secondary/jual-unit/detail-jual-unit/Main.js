"use client";

import Navbar from "../../../Navbar";
import LeftSectionRevamp from "../../../LeftSectionMarket";
import SectionJualSaham from "./SectionJual";
import SectionAjsa from "./SectionAjsa";

export default function MainDashboardDetailJual() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>PT Propertree Investa Cendekia | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionAjsa />
          <SectionJualSaham />
        </div>
      </div>
    </section>
  );
}
