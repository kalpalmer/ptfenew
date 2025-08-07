import CardInvest from "@/libs/components/card/CardInvest";
import React from "react";

const data = [
  {
    href: "/investasi/konstruksi-hillside-premiere-ciomas",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-1.jpeg",
    alt: "gambar-1",
    title: "Konstruksi Hillside Premiere Ciomas",
    location: "CIOMAS, KABUPATEN BOGOR",
    invest: "1,000,000",
    collect: "400,000,000",
    percent: "100",
    dana: "400,000,000",
    roi: "8",
    category: "Konstruksi",
    duration: "3-6 Bulan",
  },
  {
    href: "/investasi/konstruksi-casablanca-premiere-depok-a1",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-2.jpeg",
    alt: "gambar-2",
    title: "Konstruksi Casablanca Premiere Depok - A1",
    location: "KOTA DEPOK",
    invest: "100,000",
    collect: "500,000,000",
    percent: "100",
    dana: "500,000,000",
    roi: "8",
    category: "Konstruksi",
    duration: "3-6 Bulan",
  },
  {
    href: "/investasi/batulayang-riverside-x-roastkuy",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-3.png",
    alt: "gambar-3",
    title: "Batulayang Riverside X Roastkuy",
    location: "KABUPATEN BOGOR",
    invest: "100,000",
    collect: "1,000,000,000",
    percent: "100",
    dana: "1,000,000,000",
    roi: "9",
    category: "Konstruksi",
    duration: "12-14 Bulan",
  },
  {
    href: "/investasi/osaka-premiere-depok",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-4.jpg",
    alt: "gambar-4",
    title: "Osaka Premiere Depok",
    location: "KOTA DEPOK",
    invest: "100,000",
    collect: "1,000,000,000",
    percent: "100",
    dana: "1,000,000,000",
    roi: "9",
    category: "Residensial",
    duration: "12-14 Bulan",
  },
  {
    href: "/investasi/batulayang-riverside-villas",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-5.jpeg",
    alt: "gambar-5",
    title: "Batulayang Riverside Villas",
    location: "KABUPATEN BOGOR",
    invest: "100,000",
    collect: "3,500,000,000",
    percent: "100",
    dana: "3,500,000,000",
    roi: "9",
    category: "Recurring",
    duration: "10-12 Bulan",
  },
  {
    href: "/investasi/alexandria-premiere-cimanggis",
    fund: "FULLY FUNDED",
    src: "/illustration/image-card-6.png",
    alt: "gambar-6",
    title: "Alexandria Premiere Cimanggis",
    location: "KOTA DEPOK",
    invest: "100,000",
    collect: "4,000,000,000",
    percent: "100",
    dana: "4,000,000,000",
    roi: "8",
    category: "Residensial",
    duration: "20-24 Bulan",
  },
];

const MainSection = () => {
  return (
    <section className="max-w-[1700px] mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-10 md:my-12">
        {data.map((item, index) => (
          <CardInvest key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MainSection;
