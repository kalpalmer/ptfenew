import SaldoIcon from "@assets/icon/Saldo";
import { useRouter } from "next/navigation";
import React from "react";

const SectionSaldo = () => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row md:mt-4 md:ml-8 rounded p-4 md:py-0 py-2">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div
          className="bg-no-repeat bg-cover bg-center rounded-lg"
          style={{ background: "linear-gradient(to left, #4072D6, #668EDE)" }}
        >
          <div className="flex items-center px-6 shadow-md rounded-lg">
      <SaldoIcon />
      <div className="px-6 py-3 rounded-lg">
        <div className="flex justify-between items-center ">
          <p className="text-white font-semibold leading-8 text-xl">Saldo Saya</p>
        </div>
          <p className="text-white font-semibold leading-8 text-xl ">IDR 250.000.000</p>
      </div>
    </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSaldo;
