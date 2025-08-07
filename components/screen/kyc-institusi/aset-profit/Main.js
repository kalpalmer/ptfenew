"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import SectionAsetInstitusi from "libs/components/screen/kyc-institusi/aset-profit/SectionAsetProfit";


export default function MainKycAsetInstitusi() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Aset dan Profit | Propertree</title>
      <div className="flex flex-row gap-2 py-12 lg:py-[110px]">
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[250px]">
          <SectionAsetInstitusi />
        </div>
      </div>
      <BackToTop/>
    </section>
  );
}
