import CardPenawaranPenerbit from "@/libs/components/card/CardPenawaranPenerbit";
import CardPortfolio from "@/libs/components/card/CardPortfolio";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const data = [
  {
    href: "/dashboard-penerbit/pt-abadi-jaya-sejahtera",
    image: "/illustration/image-card-1.jpeg",
    title: "PT Abadi Jaya Sejahtera",
  },
];

const SectionPenawaranSaya = () => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 3);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };

  const handleAjukanPenawaran = () => {
    router.push("/dashboard-penerbit/form");
  };
  return (
    <section>
      <div className="pt-4 pr-6 justify-end flex">
        <button
          onClick={handleAjukanPenawaran}
          className="border border-[#1E50AF] py-[6px] px-3 text-[#1E50AF] text-sm leading-6 font-semibold rounded-md inline-flex"
        >
          <img src="/icon/plus.svg" className="mr-2" />
          Ajukan Penawaran
        </button>
      </div>
      <div className="rounded-lg pt-4 pb-6 px-6 space-y-4">
        {data.map((item, index) => (
          <div key={index} className="mb-4">
            <CardPenawaranPenerbit item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionPenawaranSaya;
