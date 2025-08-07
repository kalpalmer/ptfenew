"use client";

import Navbar from "../../Navbar";
import VerifPhone from "./VerifPhone";

export default function MainVerificationPhone() {
  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profile | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 ">
        <div className="flex flex-col w-full grow lg:grow-0 ">
            <VerifPhone/>
        </div>
      </div>
    </section>
  );
}
