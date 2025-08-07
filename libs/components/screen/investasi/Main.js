"use client";

import Navbar from "../dashboard/Navbar";
import BannerSection from "./BannerSection";
import MainSection from "./MainSection";

export default function MainInvestasi() {
  return (
    <section className="bg-[#F5F6F8] h-screen lg:h-full">
      <title>Investasi | Propertree</title>
      <Navbar />
      <div className="flex flex-col grow">
        <BannerSection />
        <MainSection />
      </div>
    </section>
  );
}
