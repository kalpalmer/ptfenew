"use client";

import Footer from "libs/components/layouts/footer";
import Navbar from "../dashboard/Navbar";
import SectionPendanaan from "../../../libs/screen/dashboard-indvidu/portofolio/SectionPendanaan";
import LeftSectionRevamp from "./LeftSectionRevamp";

export default function MainDashboardPortfolio() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profil | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionPendanaan />
        </div>
      </div>
      <Footer/>
    </section>
  );
}
