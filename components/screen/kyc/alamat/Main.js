"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionAlamat from "libs/components/screen/kyc/alamat/SectionAlamat";

export default function MainKycAlamat() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Alamat | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[70px] ">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionAlamat />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
