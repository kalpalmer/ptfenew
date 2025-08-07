import IconUrutkan from "@/public/icon/IconUrutkan";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import CardLineCharts from "../../../../../card/CardLineCharts";
import WhiteExcla from "@/public/icon/WhiteExcla";
import LineChart from "../../../../../card/CardLineCharts";
const data = [
  {
    saham: "RGDH",
    company: "PT Abadi Jaya Sejahtera",
    nominal: "IDR 1,500",
    value: "0.50%",
  },
  {
    saham: "GRSH",
    company: "PT Gurun Sahara",
    nominal: "IDR 1,500",
    value: "0.50%",
  },
  {
    saham: "UIPA",
    company: "PT Unilever Indonesia Pertama",
    nominal: "IDR 1,500",
    value: "0%",
  },
];

const SectionNameCompany = ({ company, saham, nominal }) => {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 4);
  const [isOpen, setIsOpen] = useState(false);

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };
  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row lg:h-auto md:mt-6 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="px-6 pt-8 pb-3 flex  justify-between ">
          <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
            {company}
          </p>
          <p className="text-[#4D4D4D] font-normal text-sm leading-8">
            Harga Terakhir
          </p>
        </div>
        <div className="px-6 pb-4 flex  justify-between ">
          <p className="text-[#828282] md:text-base leading-7 font-semibold">
            {saham}
          </p>
          <p className="text-black font-normal text-sm leading-8">
            {nominal}
          </p>
        </div>
        <hr className="mx-6 " />
        <div className="relative justify-end pr-6 pb-4 flex pt-4">
          <button
            onClick={handleButtonClick}
            className="border-[#1E50AF] border text-[#1E50AF] p-2 rounded-md md:text-lg text-babase font-medium leading-7 flex items-center"
          >
            <span className="pr-2">Line Chart</span>
            <IconUrutkan className="mr-2 h-5 w-5" />
          </button>

          {isOpen && (
            <div className="absolute justify-end mt-12 z-20 pr-2  p-2   w-64 bg-white border   rounded-md shadow-lg">
              {/* Add your sorting options here */}
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling lama
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling lama
              </p>
            </div>
          )}
        </div>
        <div className="pb-6 w-full  px-6 flex justify-center">
          <LineChart/>
        </div>
        
        <div className="bg-[#3562B7] rounded-lg mb-6 shadow-lg  mx-6">
            <div className="text-white p-4 pl-7   md:text-lg text-babase font-medium leading-7 flex items-center">
         
              <div className="relative hidden ml-auto md:grid-cols-2 grid-cols-1 md:grid  gap-3 items-center  ">
                <button className=" rounded-lg lg:w-20 bg-white py-2 items-center">
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center  ">
                    Jual Unit
                  </p>
                </button>
                <button className=" rounded-lg lg:w-20 bg-white py-2 items-center">
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center  ">
                    Pesan Unit
                  </p>
                </button>
              </div>
            </div>

          </div>
      </div>
    </section>
  );
};

export default SectionNameCompany;
