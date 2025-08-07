"use client";

import { useState, useEffect } from "react";
import { SectionInformationAbadi } from "../SectionInformation";
import Navbar from "@/libs/components/screen/dashboard/Navbar";
import SectionPictureAbadi from "../SectionPicture";
import SectionCardDetailAbadi from "../../project/Abadi";
import SectionDeskripsiDetail from "../SectionDetail";
import SectionDetailPembelian from "./SectionDetailPembelian";
import { SectionInformationPembelian } from "./SectionInformasiPembelian";

export default function DetailPembelianUtang() {
  const [isSticky, setIsSticky] = useState(false);

  // const router = useRouter()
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
      <title>Detail Pembelian | Propertree</title>
      <Navbar />

      <div className="max-w-7xl  flex flex-row  gap-3 px-2 py-6">
        <SectionDetailPembelian 
        saham="PT Abadi Jaya Sejahtera"
        dividen="6 Bulan"
        investasi="Equity"
        lembar="1.000"
        unit="100"
        total="100,000"
        admin="2,000"
        jumlah="106.500"
        />

        <div className="md:sticky lg:top-20 w-full md:top-10 bg-graysy-4 md:pl-2 -mr-96 lg:w-[433px]">
          <SectionInformationPembelian />
        </div>
      </div>
    </section>
  );
}
