import CardInvest from "@/libs/components/card/CardInvest";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const MainSection = () => {
  const router = useRouter();
  const [data, setData] = useState([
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
  ]);

  const deletePendanaan = (index) => {
    const newData = [...data];
    newData.splice(index, 1);
    setData(newData);
    alert("Berhasil membatalkan pendanaan")
  };

  return (
    <section className="w-full px-4 md:px-0 md:pl-4 lg:pl-0 mt-6">
      <div className="bg-white bg-no-repeat bg-cover bg-center rounded min-h-screen">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-gray-800 font-medium">Pendanaan Aktif</p>
          <hr className="border border-gray-200 w-full" />
        </div>
        <div className="mx-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((item, index) => (
            <div key={index}>
              <CardInvest item={item} />
              <div className="pt-2">
                <button
                  className="bg-red-500 text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-red-600 w-full  mx-auto pt-6"
                  onClick={() => deletePendanaan(index)} 
                >
                  Batalkan Pendanaan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainSection;
