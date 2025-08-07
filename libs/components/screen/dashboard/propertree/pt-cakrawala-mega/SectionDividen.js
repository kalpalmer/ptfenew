import CardPortfolio from "@/libs/components/card/CardPortfolio";
import CardRiwayatPenarikan from "@/libs/components/card/CardRiwayatPenarikan";
import { useRouter } from "next/navigation";
import { useState } from "react";


const SectionDividenEmpty = () => {

  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 md:ml-6 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4F4F4F] font-semibold text-xl leading-8">
            Riwayat Dividen
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
          <div className="flex justify-center items-center">
            <img
              src="/illustration/dividen-null.svg" // Assuming the image is in the same directory as your component
              alt="Dividen Null"
              className="md:w-1/2 md:h-1/2" // Adjust the size as needed
            />
          </div>
          <p className="text-[#4F4F4F] pb-10 text-center md:text-base text-sm leading-6 font-normal">Belum ada pembagian dividen</p>
        </div>
      </div>
    </section>
  );
};

export default SectionDividenEmpty;
