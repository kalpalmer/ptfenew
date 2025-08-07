"use client";

import React from "react";
import BackToTop from "@/libs/components/layouts/footer/BackToTop";
import MainSectionInstitusiProfile from "./SectionMainInstitusi";
import LeftSectionRevamp from "../../LeftSectionMarket";
import Navbar from "../../Navbar";

export default function MainProfileInstitusiRevamp() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profil | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <MainSectionInstitusiProfile />
        </div>
      </div>
      <BackToTop />
    </section>
  );
}
