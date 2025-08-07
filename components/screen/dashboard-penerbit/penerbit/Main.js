"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import LeftSectionPenerbit from "../LeftSectionPenerbit";
import NavbarPenerbit from "../NavbarPenerbit";
import SectionPenawaranPenerbit from "libs/components/screen/dashboard-penerbit/penerbit/SectionPenawaranPenerbit";
import SectionSaldoPenerbit from "libs/components/screen/dashboard-penerbit/penerbit/SectionSaldoPenerbit";

export default function MainDashboardPenerbit() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>Dashboard Penerbit | Propertree</title>
      <NavbarPenerbit />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionPenerbit />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionSaldoPenerbit percent="50" />
          <SectionPenawaranPenerbit />
        </div>
      </div>
      <BackToTop />
    </section>
  );
}
