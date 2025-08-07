"use client";

import Navbar from "../../../dashboard/Navbar";

import { useState, useEffect } from "react";
import SectionDeskripsiDetail from "./SectionDetail";
import SectionPictureAbadi from "./SectionPicture";
import { SectionInformationAbadi } from "./SectionInformation";
import SectionCardDetailAbadi from "../project/Abadi";
import Footer from "@/libs/components/layouts/footer";
import CardProjectPenawaranAbadi from "@/libs/components/card/CardProjectPenawaranAbadi";

export default function Abadi() {
  const [isSticky, setIsSticky] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;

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
        <SectionPictureAbadi/>
        <CardProjectPenawaranAbadi/>
        <div className="md:sticky lg:top-20 md:top-10 bg-graysy-4 md:pl-2 -mr-96 lg:w-[400px]">
          <SectionInformationAbadi />
        </div>
      </div>
      <div className="max-w-7xl gap-8 px-4 py-6  md:ml-44">
        <SectionDeskripsiDetail />
      </div>
      <Footer/>
    </section>
  );
}
