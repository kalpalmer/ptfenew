import CardLaporanDetail from "@/libs/components/card/CardLaporan";
import CardPenawaranPenerbit from "@/libs/components/card/CardPenawaranPenerbit";
import CardPortfolio from "@/libs/components/card/CardPortfolio";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const data = [
  {
    href: "/dashboard-penerbit/pt-abadi-jaya-sejahtera",
    image: "/illustration/image-card-1.jpeg",
    title: "Pembagian Hasil Tahap Dua",
    date: "20/2/2021",
    status: "Terverifikasi"
  },
];

const SectionLaporanKeuanganDetail = () => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 3);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  return (
    <section>
   
      <div className="rounded-lg pt-4 pb-6 px-6 space-y-4">
        {data.map((item, index) => (
          <div key={index} className="mb-4">
            <CardLaporanDetail item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionLaporanKeuanganDetail;
