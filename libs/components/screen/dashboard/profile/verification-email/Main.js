"use client";

import Navbar from "../../Navbar";
import VerifEmail from "./VerifEmail";

export default function MainVerificationEmail() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profile | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[48px]">
        <div className="flex flex-col w-full grow lg:grow-0 ">
            <VerifEmail/>
        </div>
      </div>
    </section>
  );
}
