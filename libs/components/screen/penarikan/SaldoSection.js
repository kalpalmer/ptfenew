import React from "react";

const SaldoSection = ({ currentBalance }) => {
  return (
    <section className="w-full lg:w-1/4 h-max px-4 md:px-0 md:pr-4 mt-6 lg:pr-0">
      <div className="rounded-t md:rounded-r bg-[#4072D6] p-4 lg:p-6 space-y-4">
        <div className="flex flex-row items-center gap-2 text-white font-semibold">
          <span>•</span>
          <h3>Saldo</h3>
        </div>
        <div className="flex flex-row gap-2 text-xl items-center">
          {/* <p className="text-white font-medium">IDR </p> */}
          <p className="text-white font-extrabold">
            {new Intl.NumberFormat("en-EN", {
              style: "currency",
              currency: "IDR",
              currencyDisplay: "symbol",
              minimumSignificantDigits: 3,
            })
              .format(currentBalance)
              .replace("IDR", "Rp")}
          </p>
        </div>
        <hr className="border border-white w-full" />
        <p className="text-white">Informasi Bank Anda</p>
        <div className="rounded-lg bg-black p-4  shadow-lg">
          <img
            src="/illustration/ill_chip.svg"
            alt="chip"
            loading="lazy"
            className="w-12"
          />
          <div className="mt-12">
            <p className="text-white font-normal">BANK BSI</p>
            <p className="text-white font-normal">1234 5678 9123 4567</p>
            <p className="text-white font-semibold">ILHAM FAWWAZ</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaldoSection;
