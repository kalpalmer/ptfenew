"use client";

import Footer from "@/libs/components/layouts/footer";
import BackToTop from "@/libs/components/layouts/footer/BackToTop";
import NavbarPenerbitLp from "./NavbarPenerbitLp";
import { SectionBannerPenerbit } from "./SectionBannerPenerbit";
import { SectionPertanyaanPenerbit } from "./SectionPertanyaan";
import SectionCaraPemodalPenerbit from "./SectionCaraPemodalPenerbit";

export default function MainPenerbitLp() {
  return (
    <section className=" h-screen   lg:h-full">
      <title>Penerbit | Propertree</title>
      <NavbarPenerbitLp />
      <div className="md:flex md:flex-col grow">
        <SectionBannerPenerbit />
        <SectionPertanyaanPenerbit />
        <SectionCaraPemodalPenerbit />
      </div>
      <Footer />
      <BackToTop />
    </section>
  );
}
