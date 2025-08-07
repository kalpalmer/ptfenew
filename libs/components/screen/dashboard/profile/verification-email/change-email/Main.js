"use client";

import Navbar from "../../../Navbar";
import ChangeEmail from "./ChangeEmail";


export default function MainChangeEmail() {
  return (
    <section className="bg-[#F5F6F8] ">
      <title>Ganti Email | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2">
        <div className="flex flex-col w-full grow lg:grow-0 ">
          <ChangeEmail/>
        </div>
      </div>
    </section>
  );
}
