"use client";

import CardSection from "./CardSection";
import PictureSection from "./PictureSection";
import Navbar from "../../dashboard/Navbar";
import BreadcrumbSection from "./BreadcrumbSection";
import InformationSection from "./InformationSection";

export default function MainDetailInvestasi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Investasi | Propertree</title>
      <Navbar />
      <BreadcrumbSection />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection />
        <CardSection />
      </div>
      <InformationSection />
    </section>
  );
}
