"use client";

import Navbar from "../dashboard/Navbar";
import BreadcrumbSection from "../investasi/detail-investasi/BreadcrumbSection";
import InformationSection from "../investasi/detail-investasi/InformationSection";
import PictureSection from "../investasi/detail-investasi/PictureSection";
import CardSection from "./CardSection";

export default function AlexandriaProject() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Proyek | Propertree</title>
      <Navbar />
      <BreadcrumbSection title="Alexandria Premiere Cimanggis" />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection alt="gambar-6" src="/illustration/image-card-6.png" />
        <CardSection
          title="Alexandria Premiere Cimanggis"
          locations="KOTA DEPOK"
          type="Residensial"
          percent="0"
          collect="4,000,000,000"
          needs="4,000,000,000"
          invest="100,000"
          grade="A"
          duration="20-24 Bulan"
          roi="8"
          saldo="20,000,000"
        />
      </div>
      <InformationSection />
    </section>
  );
}
