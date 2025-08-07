"use client";

import Footer from "@/libs/components/layouts/footer";
import Navbar from "../dashboard/Navbar";
import MainSectionListPenawaran from "./MainSection";
import MainSectionPendanaan from "./MainSection";
import SectionBanner from "./SectionBanner";

export default function MainRevampPendanaan() {
  return (
    <section className=" h-screen lg:h-full">
      <title>Penawaran | Propertree</title>
      <Navbar />
      <div className="flex flex-col grow">
        <SectionBanner />
        <MainSectionListPenawaran/>
      </div>
      <Footer/>
    </section>
  );
}
