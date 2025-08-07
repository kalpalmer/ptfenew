import { useRouter } from "next/navigation";
import React from "react";

const SectionRgdh = ({ saham, company}) => {
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-8 md:ml-8 rounded p-4 md:py-0 py-2  ">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className="bg-no-repeat bg-cover bg-center  rounded-lg bg-white">
          <div className="grid shadow-md rounded-lg">
            <div className="p-4 justify-center rounded-lg h-[130px] flex flex-col space-y-4">
              <div className="lg:w-[480px]  flex items-center flex-row">
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-black font-normal text-base leading-7">
                      {saham}
                    </p>
                  </div>
                  <p className="text-[#828282] pt-3 text-sm font-semibold leading-6 ">
                {company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionRgdh;
