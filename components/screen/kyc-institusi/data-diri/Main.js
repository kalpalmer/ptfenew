"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionDataDiriInstitusi from "libs/components/screen/kyc-institusi/data-diri/SectionDataDiriInstitusi";


export default function MainKycDataDiriInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Data Perusahaan | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[110px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionDataDiriInstitusi />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
