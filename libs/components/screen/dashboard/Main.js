"use client";

import LeftSectionRevamp from "./LeftSectionRevamp";
import MainSection from "./MainSection";
import Navbar from "./Navbar";
import SectionPendanaan from "./SectionPendanaan";
import StepSection from "./StepSection";

export default function MainDashboard() {
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>Dashboard | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <MainSection />
          <SectionPendanaan />
        </div>
      </div>
    </section>
  );
}
