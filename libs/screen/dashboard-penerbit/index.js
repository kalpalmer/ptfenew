"use client";

import BackToTop from "libs/components/layouts/footer/BackToTop";
import Navbar from "components/screen/dashboard/Navbar";
import MainSectionPenerbitProfile from "libs/components/screen/dashboard-penerbit/profile/MainSectionProfile";
import LeftSectionPenerbit from "components/screen/dashboard-penerbit/LeftSectionPenerbit";

export default function MainProfilePenerbitPenerbit() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profil Penerbit | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionPenerbit />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <MainSectionPenerbitProfile />
        </div>
      </div>
      <BackToTop />
    </section>
  );
}
