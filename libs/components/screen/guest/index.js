"use client";

import Footer from "@/libs/components/layouts/footer";
import Navbar from "../dashboard/Navbar";
import SectionBanner from "./SectionBanner";
import { SectionConsultanRevamp } from "./SectionConsult";
import SectionKeuntungan from "./SectionKeuntungan";
import SectionListPenawaran from "./SectionListPenawaran";
import SectionMenu from "./SectionMenu";
import SectionPartner from "./SectionPartner";

export default function GuestPage() {
  return (
    <section className=" h-full">
      <title>Propertree Id | Guest Page</title>
      <Navbar />
      <div className="md:flex md:flex-col grow">
        <SectionBanner />
        <SectionMenu />
        <SectionKeuntungan />
        {/* <SectionListPenawaran /> */}
        <SectionConsultanRevamp/>
        <SectionPartner/>
        
      </div>
        <Footer/>
    </section>
  );
}
