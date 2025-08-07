import CardJualSaham from "@/libs/components/card/CardJualSaham";
import CardLisSaham from "@/libs/components/card/CardLisSaham";
import CardPesanSaham from "@/libs/components/card/CardPesanSaham";
import CardRiwayatPembelian from "@/libs/components/card/CardRiwayatPembelian";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const data = [
  {
    company: "PT Propertree Investa Cendekia",
    order: "123456",
    jumlah: "5 Unit",
    harga: "250.000",
    total: "250.000",
    kode: "KGPR",
    total: "0",
    tipe: "Beli",
    status: "Open",
  },
  {
    company: "PT Propertree Investa Cendekia",
    order: "123456",
    jumlah: "5 Unit",
    harga: "250.000",
    total: "250.000",
    kode: "KGPR",
    total: "500,000",
    tipe: "Jual",
    status: "Fully Matched",
  },
  {
    company: "PT Propertree Investa Cendekia",
    order: "123456",
    jumlah: "5 Unit",
    harga: "250.000",
    total: "250.000",
    kode: "KGPR",
    total: "0",
    tipe: "Beli",
    status: "Open",
  },
  {
    kode: "KGPR",
    total: "0",
    tipe: "Beli",
    status: "Open",
  },


];

const SectionLisPesan = () => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 4);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-12 md:ml-6 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            Pesan Unit
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
        </div>
        <div className="md:px-6 px-6 rounded-lg pt-2 pb-6 space-y-4">
          {dataToShow.map((item, index) => (
            <div key={index} className="mb-4">
              <CardPesanSaham item={item} />
            </div>
          ))}
          {data.length > 4 && (
            <div className="py-4 justify-center flex">
              <button
                onClick={handleToggleShowAll}
                className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3   text-[#4072D6]"
              >
                {showAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SectionLisPesan;
