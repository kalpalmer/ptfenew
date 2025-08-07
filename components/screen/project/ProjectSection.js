import React from "react";
import CardProject from "libs/components/card/CardProject";
import BannerSection from "libs/components/screen/investasi/BannerSection";

const data = [
  {
    href: "/investasi/project/osaka-premiere-depok",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-4.jpg",
    alt: "gambar-4",
    title: "Osaka Premiere Depok",
    location: "KOTA DEPOK",
    invest: "100,000",
    collect: "1,000,000,000",
    percent: "0",
    dana: "1,000,000,000",
    roi: "9",
    category: "Residensial",
    duration: "12-14 Bulan",
  },
  {
    href: "/investasi/project/batulayang-riverside-villas",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-5.jpeg",
    alt: "gambar-5",
    title: "Batulayang Riverside Villas",
    location: "KABUPATEN BOGOR",
    invest: "100,000",
    collect: "3,500,000,000",
    percent: "0",
    dana: "3,500,000,000",
    roi: "9",
    category: "Recurring",
    duration: "10-12 Bulan",
  },
  {
    href: "/investasi/project/alexandria-premiere-cimanggis",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-6.png",
    alt: "gambar-6",
    title: "Alexandria Premiere Cimanggis",
    location: "KOTA DEPOK",
    invest: "100,000",
    collect: "4,000,000,000",
    percent: "0",
    dana: "4,000,000,000",
    roi: "8",
    category: "Residensial",
    duration: "20-24 Bulan",
  },
];

const ProjectSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4">
      <title>List Proyek | Propertree</title>
      <BannerSection/>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-10 md:my-12">
        {data.map((item, index) => (
          <CardProject key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
