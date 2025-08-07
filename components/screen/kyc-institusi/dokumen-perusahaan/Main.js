"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionDokumenPerusahaanInstitusi from "libs/components/screen/kyc-institusi/dokumen-perusahaan/SectionDokumenPerusahaan";


export default function MainKycDokumenPerusahaanInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Dokumen Perusahaan | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[110px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionDokumenPerusahaanInstitusi />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
