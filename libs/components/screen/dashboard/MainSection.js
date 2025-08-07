import { useRouter } from "next/navigation";
import React from "react";

const MainSection = () => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse md:flex-row gap-5 md:mt-12  md:ml-8 rounded p-4 md:py-0 py-4">
      <div className=" space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className="bg-no-repeat bg-cover bg-center bg-white rounded">
          <div className="grid shadow-md rounded-lg grid-cols-1 md:grid-cols-2">
            <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col space-y-4">
              <div className="lg:w-[480px]  flex items-center flex-row">
                <span className="py-2 text-white text-center font-semibold">
                  <img alt="icon" src="/icon/Coin.svg" />
                </span>
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                      Total Portofolio
                    </p>
                    <img
                      alt="icon"
                      src="/icon/Exclamation.svg"
                      className="w-4"
                    />
                  </div>
                  <p className="text-[#4072D6] text-base leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col space-y-4">
              <div className="  lg:w-[480px] flex items-center flex-row">
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                      Sisa Limit Pendanaan
                    </p>
                    <img
                      alt="icon"
                      src="/icon/Exclamation.svg"
                      className="w-4"
                    />
                  </div>
                  <p className="text-[#4072D6] text-base leading-7 font-semibold">
                    <span className="text-[#BDBDBD]">IDR</span> 4,083,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* RIGHT SECTION */}
      <div className="w-full lg:w-4/12 space-y-4">
        {/* SECTION MEMBER */}
        <div className="bg-left bg-white shadow-md rounded-lg h-[150px]">
          <div className="pl-4 flex flex-col">
            <div className="items-center pt-5 flex flex-row gap-1">
              <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                Profil Risiko
              </p>
              <img alt="icon" src="/icon/Exclamation.svg" className="w-4" />
            </div>
            <div className="items-center flex  gap-1">
              <span className="py-2 text-white text-center font-semibold pr-2">
                <img alt="icon" src="/icon/RiskCircle.svg" />
              </span>
              <img alt="icon" src="/icon/Ellipse.svg" className="w-3" />
              <p className="text-[#4F4F4F]  font-normal text-sm leading-6">50% Utang (10 Proyek)
              </p>
            </div>
          </div>
        </div>
        {/* SECTION PERSENTASE */}

      </div>

    </section>
  );
};

export default MainSection;
