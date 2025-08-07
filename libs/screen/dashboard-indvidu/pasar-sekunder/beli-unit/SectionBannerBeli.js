import WhiteExcla from "@assets/icon/WhiteExcla";
import { useRouter } from "next/router";
import React from "react";

export default function SectionBannerBeli() {
  const router = useRouter();

  const navigateToJualUnit = () => {
    router.push("/dashboard/market-secondary/jual-unit");
  };
  const navigateToBeliUnit = () => {
    router.push("/dashboard/market-secondary/pesan-unit");
  };
  return (
    <section>
      <div className="bg-[#1E50AF] shadow-400 mt-8 border md:rounded-lg">
        <div className="p-4 flex flex-col md:space-y-4">
          <div className="md:p-4 justify-center rounded-lg h-[130px] flex flex-col md:space-y-4">
            <div className="lg:w-[480px]  flex items-center flex-row">
              <div className="md:pl-4  flex flex-col">
                <div className="items-center md:pt-4  gap-1">
                  <p className="text-white md:text-2xl text-xl leading-10 font-semibold">
                    Selamat Datang di Pasar Sekunder!
                  </p>
                </div>
                <p className="text-white md:text-base text-sm font-normal leading-7 md:pt-4">
                  Di sini kamu bisa melakukan jual beli saham dengan mudah
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#3562B7] rounded-lg shadow-lg ">
            <div className="text-white md:p-4 p-2 md:pl-7    md:text-lg text-babase font-medium leading-7 flex items-center">
              <WhiteExcla className="mr-2 h-5 w-5" />
              <p className="pl-1 md:text-base text-sm leading-6 font-semibold">
                Pasar Sekunder dibuka sampai 20 Agustus 2021
              </p>
              <div className="relative hidden ml-auto md:grid-cols-2 grid-cols-1 md:grid  gap-3 items-center  ">
                <button
                  className="rounded-lg lg:w-20 bg-white py-2 items-center"
                  onClick={navigateToJualUnit}
                >
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center  ">
                    Jual Unit
                  </p>
                </button>
                <button
                  className=" rounded-lg lg:w-20 bg-white py-2 items-center"
                  onClick={navigateToBeliUnit}
                >
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center  ">
                    Pesan Unit
                  </p>
                </button>
              </div>
            </div>
              <div className="grid-cols-2 grid md:hidden gap-3 p-2">
                <button
                  className="rounded-lg lg:w-20 bg-white py-2 items-center"
                  onClick={navigateToJualUnit}
                >
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center">
                    Jual Unit
                  </p>
                </button>
                <button
                  className=" rounded-lg lg:w-20 bg-white py-2 items-center"
                  onClick={navigateToBeliUnit}
                >
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center  ">
                    Pesan Unit
                  </p>
                </button>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
