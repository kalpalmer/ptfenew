import SaldoIcon from "@assets/icon/Saldo";
import React from "react";

export default function SectionSaldo() {
  return (
    <section className="pt-4">
      <div
        className="shadow-400 border md:rounded-lg md:p-6 p-3"
        style={{ background: "linear-gradient(to left, #4072D6, #668EDE)"}}
      >
        <div className="flex justify-between">
          <div className="inline-flex">
            <SaldoIcon />
            <h1 className="text-white md:text-xl font-semibold leading-8 ml-3">Saldo Saya</h1>
          </div>
          <p className="text-white md:text-xl font-semibold leading-8">IDR 250.000.000</p>
        </div>
      </div>
    </section>
  );
}
