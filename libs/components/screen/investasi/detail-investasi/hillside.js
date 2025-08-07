"use client";

import Navbar from "../../dashboard/Navbar";
import BreadcrumbSection from "./BreadcrumbSection";
import CardSection from "./CardSection";
import InformationSection from "./InformationSection";
import PictureSection from "./PictureSection";

export default function Hillside() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Investasi | Propertree</title>
      <Navbar />
      <BreadcrumbSection title="Konstruksi Hillside Premiere Ciomas" />
      <div className="max-w-7xl  flex flex-col lg:flex-row grow gap-6 px-4 py-6 justify-center">
        <PictureSection alt="gambar-1" src="/illustration/image-card-1.jpeg" />
        <CardSection
          title="Konstruksi Hillside Premiere Ciomas"
          locations="KABUPATEN BOGOR"
          type="Konstruksi"
          percent="100"
          collect="400,000,000"
          needs="400,000,000"
          invest="1,000,000"
          grade="A"
          duration="3-6 Bulan"
          roi="8"
          saldo="20,000,000"
        />
      </div>
        {/* <div className="md:sticky lg:top-20">
          <CardSection
            title="Konstruksi Hillside Premiere Ciomas"
            locations="KABUPATEN BOGOR"
            type="Konstruksi"
            percent="100"
            collect="400,000,000"
            needs="400,000,000"
            invest="1,000,000"
            grade="A"
            duration="3-6 Bulan"
            roi="8"
            saldo="20,000,000"
          />
          </div> */}
      <InformationSection />
    </section>
  );
}
