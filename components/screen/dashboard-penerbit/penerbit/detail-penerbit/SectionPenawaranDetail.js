import CardPenawaranPenerbit from "@/libs/components/card/CardPenawaranPenerbit";
import CardPortfolio from "@/libs/components/card/CardPortfolio";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const data = [
  {
    href: "/dashboard-penerbit/pt-abadi-jaya-sejahtera",
    image: "/illustration/rumah-penawaran-1.png",
    title: "PT Abadi Jaya Sejahtera",
  },
];

const SectionPenawaranDetail = () => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 3);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  return (
    <section>
      <div className="pt-4 px-8">
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Foto Proyek
        </p>
        <img
          src="/illustration/image-card-1.jpeg"
          width={224}
          height={189}
          className="rounded pb-4"
        />
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Nama Penawaran
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          PT Abadi Jaya Sejahtera
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Periode Dividen
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          6 Bulan
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Harga Dividen
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Harga Per Unit
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Nilai Total
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Rp 1.500.000
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">Jenis</p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">Saham</p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Minimum Pembelian
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          1 Unit
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Total Unit
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          1.500.000 Unit
        </p>
        <h1 className="text-[#4D4D4D] font-bold text-lg leading-8 pb-4">
          Alamat
        </h1>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Provinsi
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Jawa Barat
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">Kota</p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">Depok</p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Kecamatan
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Sukmajaya
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Kelurahan
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Mekarjaya
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">Alamat</p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          Mekarjaya
        </p>
        <p className="text-[#828282] font-semibold text-sm leading-6">
          Kode Pos
        </p>
        <p className="text-black font-semibold text-sm leading-6 pb-4">
          312334
        </p>
      </div>
    </section>
  );
};

export default SectionPenawaranDetail;
