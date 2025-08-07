"use client";

import Navbar from "../../../Navbar";
import LeftSectionRevamp from "../../../LeftSectionMarket";
import SectionRgdh from "./kpgr";
import SectionSaldo from "./SectionSaldo";
import SectionBeliSaham from "./SectionBeliSaham";

export default function MainDashboardDetailBeli() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>PT Abadi Jaya | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionRgdh saham="RGDH" company="PT Abadi Jaya" />
          <SectionSaldo />
          <SectionBeliSaham
            saham="RGDH"
            company="PT Abadi Jaya"
            price="IDR 1,500"
            pot="0,50%"
            high="50,300"
            prev="100,000"
            chg="100,000"
            percentage="-0.1%"
            low="50,000"
            unit="50"
            total="3,5M"
          />
        </div>
      </div>
    </section>
  );
}
