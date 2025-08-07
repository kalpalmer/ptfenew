"use client";

import Navbar from "../dashboard/Navbar";
import LeftSection from "../dashboard/LeftSectionRevamp";
import MainSection from "../dashboard/MainSection";
import PenarikanSection from "./PenarikanSection";
import SaldoSection from "./SaldoSection";
import { useState } from "react";

export default function MainPenarikan() {
  const initialBalance = 20000000;
  const [currentBalance, setCurrentBalance] = useState(initialBalance);

  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <title>Penarikan | Propertree</title>
      <Navbar />
      <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
        <LeftSection />
        <div className="flex flex-col-reverse md:flex-row w-full grow lg:grow-0 lg:ml-[290px] lg:mr-5">
          <PenarikanSection
            currentBalance={currentBalance}
            setCurrentBalance={setCurrentBalance}
            initialBalance={initialBalance}
          />
          <SaldoSection
            currentBalance={currentBalance}
            initialBalance={initialBalance}
          />
        </div>
      </div>
    </section>
  );
}
