"use client";

import animationData from "@assets/lottieAnimation/404.json";
import { Buttons } from "libs/components/buttons";
import LayoutHome from "libs/layouts/LayoutHome";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function Custom404() {
  return (
    <LayoutHome title="Halaman tidak ditemukan">
      <section className="max-w-7xl mx-auto my-10 p-4 text-center relative">
        <div className="max-w-[750px] mx-auto">
          <Lottie animationData={animationData} loop={true} />
        </div>

   
        <h2 className="text-[2rem] text-[#1E50AF] md:text-[3rem] font-black">HALAMAN TIDAK DITEMUKAN</h2>
        <p className="font-bold">
          Halaman yang anda cari tidak dapat ditemukan. Dimohon untuk refresh web anda atau kembali
          ke home.
        </p>
        <Buttons links="/" title="Kembali ke Home" color="404" className="mx-auto my-8 px-8 rounded-lg" />
      </section>
       </LayoutHome>
  );
}
