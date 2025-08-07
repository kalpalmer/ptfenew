"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionSignatureInstitusi from "libs/components/screen/kyc-institusi/signature/SectionSignatureInstitusi";


export default function MainKycSignatureInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Tanda Tangan | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionSignatureInstitusi />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
