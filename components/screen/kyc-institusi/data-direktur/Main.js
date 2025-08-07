"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionDataDirektur from "libs/components/screen/kyc-institusi/data-direktur/SectionDataDirektur";

export default function MainKycDirekturInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Data Direktur Utama | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[110px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionDataDirektur />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
