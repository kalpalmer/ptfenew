"use client";

import BackToTop from "@/libs/components/layouts/footer/BackToTop";
import LeftSectionPenerbit from "../../LeftSectionPenerbit";
import NavbarPenerbit from "../../NavbarPenerbit";
import SectionPendanaanDetail from "./SectionPendanaanDetail";
import SectionPenawaranPenerbitDetail from "./SectionPenawaranPenerbitDetail";

export default function MainDashboardPenerbitDetail() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>Dashboard Penerbit | Propertree</title>
      <NavbarPenerbit />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">W
        <LeftSectionPenerbit />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionPendanaanDetail 
          percent="95"
          />
          <SectionPenawaranPenerbitDetail />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
