"use client";

import LeftSection from "../dashboard/LeftSection";
import Navbar from "../dashboard/Navbar";
import MainSection from "./MainSection";

export default function MainProfile() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profile | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSection />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <MainSection />
        </div>
      </div>
    </section>
  );
}
