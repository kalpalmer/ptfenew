"use client";

import Navbar from "../../dashboard/Navbar";
import BreadcrumbSection from "./BreadcrumbSection";
import CardSection from "./CardSection";
import InformationSection from "./InformationSection";
import PictureSection from "./PictureSection";

export default function Casablanca() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Investasi | Propertree</title>
      <Navbar />
      <BreadcrumbSection
        title="Konstruksi Casablanca Premiere Depok - A1"
      />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection alt="gambar-2" src="/illustration/image-card-2.jpeg" />
        <CardSection
          title="Konstruksi Casablanca Premiere Depok - A1"
          locations="KOTA DEPOK"
          type="Konstruksi"
          percent="100"
          collect="500,000,000"
          needs="500,000,000"
          invest="100,000"
          grade="A"
          duration="3-6 Bulan"
          roi="8"
          saldo="20,000,000"
        />
      </div>
      <InformationSection />
    </section>
  );
}
