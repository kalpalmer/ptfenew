"use client";

import React from "react";
import LeftSectionRevamp from "../LeftSectionRevamp";
import Navbar from "../Navbar";
import MainSectionInstitusiProfile from "./institusi/SectionMainInstitusi";
import Footer from "libs/components/layouts/footer";
import SectionMain from "libs/components/screen/dashboard/profile/SectionMain";

// Data pengguna dari JSON
const userData = {
  users: [
    {
      email: "ilhmfwaz02@gmail.com",
      role: "individu",
    },
    {
      email: "adminpropertreeid@gmail.com",
      role: "institusi",
    },
    {
      email: "abiyyuihsan13@gmail.com",
      password: "Password1",
      role: "penerbit",
    },
  ],
};

export default function MainProfileRevamp() {
  const userRole = userData.users.find(
    (user) => user.email === "adminpropertreeid@gmail.com"
  )?.role;

  const MainSectionComponent =
    userRole === "institusi" ? MainSectionInstitusiProfile : SectionMain;

  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Profil | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <MainSectionComponent />
        </div>
      </div>
      <Footer/>
    </section>
  );
}
