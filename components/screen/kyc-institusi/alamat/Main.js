"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionAlamatInstitusi from "libs/components/screen/kyc-institusi/alamat/SectionAlamatInstitusi";

export default function MainKycAlamatInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Alamat Perusahaan | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[110px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionAlamatInstitusi />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
