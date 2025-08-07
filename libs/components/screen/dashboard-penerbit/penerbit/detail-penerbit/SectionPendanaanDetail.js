import { useRouter } from "next/navigation";
import React from "react";

const LoadingBar = ({ percent }) => {
  return (
    <div className="relative pt-1">
      <div className="flex h-3 mb-4 overflow-hidden text-xs bg-[#F2F2F2] rounded">
        <div
          style={{ width: `${percent}%` }}
          className="flex flex-col text-center whitespace-nowrap rounded-[50px] text-white justify-center bg-[#1E50AF]"
        >


      <p className="text-[#F2F2F2] text-[10px] ml-auto font-normal leading-6 pr-1">{percent}%</p>

        </div>
      </div>
    </div>
  );
};

const SectionPendanaanDetail = ({percent}) => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse md:flex-row gap-5 md:mt-12  md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="w-full lg:w-5/12 space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className=" bg-white rounded">
          <div className="shadow-md rounded-lg">
            <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col ">
              <p className="text-[#4F4F4F] font-normal text-sm leading-6 pb-3">Progres Pendanaan</p>
           <LoadingBar percent={percent}/>
           <div className="flex justify-between">
           <p className="text-[#4F4F4F] font-normal text-sm leading-6 pb-3">1.450.000/<span className="text-sm font-normal leading-6">1.500.000</span></p>
           </div>
            </div>

          </div>
        </div>
      </div>
      <div className="w-full lg:w-5/12 space-y-4">
        <div className="bg-left bg-white shadow-md rounded-lg h-[150px]">
          <div className="p-4 justify-center rounded-lg h-[150px] flex flex-col space-y-4">
            <div className="lg:w-[480px] flex items-center flex-row">
              <span className="py-2 text-white text-center font-semibold">
                <img alt="icon" src="/icon/Pendana.svg" />
              </span>
              <div className="pl-4 flex flex-col">
                <div className="items-center flex flex-row gap-1">
                  <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                    Pendana Terdaftar
                  </p>
                </div>
                <p className="text-[#4F4F4F] font-bold text-base leading-[27px]">
                  150
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPendanaanDetail;
