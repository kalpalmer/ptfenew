"use client";

import Navbar from "../dashboard/Navbar";
import LeftSection from "../dashboard/LeftSectionRevamp";
import MainSection from "./MainSection";

export default function MainPendanaanSayas() {
  return (
    <section className="bg-[#F5F6F8] h-screen ">
      <title>Pendanaan Saya | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSection />
        <div className="flex w-full grow lg:grow-0 lg:ml-[290px] lg:mr-5">
          <MainSection />
        </div>
      </div>
    </section>
  );
}
