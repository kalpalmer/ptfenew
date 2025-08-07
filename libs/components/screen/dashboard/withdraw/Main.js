"use client";

import { useState } from "react";
import LeftSectionRevamp from "../LeftSectionRevamp";
import Navbar from "../Navbar";
import SectionNominal from "./SectionNominal";
import SectionPenarikan from "./SectionPenarikan";
import SectionRiwayatPenarikan from "./SectionRiwayatPenarikan";
import SectionTotal from "./SectionTotal";

export default function MainDashboardWithdraw() {
  const initialBalance = 20000000
  const [currentBalance, setCurrentBalance] = useState(initialBalance)
  return (
    <section className="bg-[#F5F6F8] h-full">
      <title>Penarikan| Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSectionRevamp />
        <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
          <SectionNominal
            currentBalance={currentBalance}
            initialBalance={initialBalance}
          />
          <SectionTotal />
          <SectionPenarikan
            currentBalance={currentBalance}
            setCurrentBalance={setCurrentBalance}
            initialBalance={initialBalance}
          />
          <SectionRiwayatPenarikan
          />
        </div>
      </div>
    </section>
  );
}
