import React from "react";

export default function SectionNominal({ currentBalance }) {
  return (
    <section>
      <div
        className="bg-no-repeat mt-8 bg-cover bg-center  md:rounded-lg"
        style={{ background: "linear-gradient(to left, #4072D6, #668EDE)" }}
      >
        <div className="grid shadow-md rounded-lg">
          <div className="p-4 justify-center rounded-lg flex flex-col">
            <div className="lg:w-[480px]  flex items-center flex-row">
              <div className="pl-4 flex flex-col">
                <div className="items-center flex flex-row gap-1">
                  <p className="text-white font-normal md:text-xl text-lg leading-6">
                    Nominal Penarikan Tersedia
                  </p>
                </div>
                <p className="text-white pt-3 md:text-lg text-base font-bold">IDR 900,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
