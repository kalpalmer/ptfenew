"use client";

import Navbar from "../../dashboard/Navbar";
import BreadcrumbSection from "./BreadcrumbSection";
import CardSection from "./CardSection";
import InformationSection from "./InformationSection";
import PictureSection from "./PictureSection";

export default function BatulayangVillas() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Investasi | Propertree</title>
      <Navbar />
      <BreadcrumbSection title="Batulayang Riverside Villas" />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection alt="gambar-5" src="/illustration/image-card-5.jpeg" />
        <CardSection
          title="Batulayang Riverside Villas"
          locations="KABUPATEN BOGOR"
          type="Recurring"
          percent="100"
          collect="3,500,000,000"
          needs="3,500,000,000"
          invest="100,000"
          grade="A"
          duration="10-12 Bulan"
          roi="9"
          saldo="20,000,000"
        />
      </div>
      <InformationSection />
    </section>
  );
}
