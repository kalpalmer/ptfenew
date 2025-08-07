"use client";

import Navbar from "../dashboard/Navbar";
import BreadcrumbSection from "../investasi/detail-investasi/BreadcrumbSection";
import InformationSection from "../investasi/detail-investasi/InformationSection";
import PictureSection from "../investasi/detail-investasi/PictureSection";
import CardSection from "./CardSection";

const BatulayangProject = () => {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Proyek | Propertree</title>
      <Navbar />
      <BreadcrumbSection title="Batulayang Riverside Villas" />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection alt="gambar-5" src="/illustration/image-card-5.jpeg" />
        <CardSection
          title="Batulayang Riverside Villas"
          locations="KABUPATEN BOGOR"
          type="Recurring"
          percent="0"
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
};

export default BatulayangProject;
