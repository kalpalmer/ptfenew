"use client";

import Navbar from "../../../dashboard/Navbar";
import { useState, useEffect } from "react";
import SectionPicture from "../cakrawala/SectionPicture";
import SectionCardPropertree from "../project/Propertree";
import { SectionInformationFull } from "./SectionInformationFull";
import SectionDeskripsiPropertree from "./SectionDeskripsiPropertree";

export default function Propertree() {
  const [isSticky, setIsSticky] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;

    // Adjust the offset value according to your layout
    const threshold = 200;

    setIsSticky(offset > threshold);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Detail Investasi | Propertree</title>
      <Navbar />

      <div className="max-w-7xl flex flex-col lg:flex-row  gap-3 px-2 py-6">
        <SectionPicture alt="gambar-1" src="/illustration/image-card-1.jpeg" />
        {/* <div className={`relative flex-grow ${isSticky ? 'lg:ml-80' : ''}`}> */}
        <SectionCardPropertree 
          title="PT Claster"
          type="Konstruksi"
          percent="100"
          collect="400,000,000"
          needs="1,000,000,000"
          invest="1,000,000"
          grade="A"
          duration="3-6 Bulan"
          roi="8"
          saldo="20,000,000"
          status="Utang"   
          tempat="CMIH-OBG1-2021"
          unit="0"
          hari="0 Hari"
          tanggal="27 Februari 2024"
          kupon="6 Bulan"
        />
        {/* </div> */}
        <div className="md:sticky lg:top-20 md:top-10 bg-graysy-4 md:pl-2 -mr-96 lg:w-[400px]">
          <SectionInformationFull />
        </div>
      </div>
      <div className="max-w-7xl gap-8 px-4 py-6  md:ml-44">
        <SectionDeskripsiPropertree />
      </div>
    </section>
  );
}
