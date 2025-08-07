import CardProject from "@/libs/components/card/CardProject";
import React, { useState } from "react";

const MainSection = () => {
  const [data, setData] = useState([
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
  ]);
  return (
    <section className="w-full px-4 md:px-0 md:pl-4 lg:pl-0 mt-6">
      <div className="bg-white bg-no-repeat bg-cover bg-center rounded min-h-screen">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-gray-800 font-medium">Pengajuan Proyek Aktif</p>
          <hr className="border border-gray-200 w-full" />
        </div>
        <div className="mx-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((item, index) => (
            <div key={index}>
              <CardProject item={item} />
              <div className="pt-2">
                {/* <button
                  className="bg-red-500 text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-red-600 w-full  mx-auto pt-6"
                  onClick={() => deletePendanaan(index)}
                >
                  Batalkan Pendanaan
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainSection;
