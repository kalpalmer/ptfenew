import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import modalJualUnit from "/resources/market.json";

const SectionAjsa = ({ saham, company }) => {
  const router = useRouter();
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    setPreviewData(modalJualUnit?.portofolio_jual_unit[0]);
  }, []);

  return (
    <section className="flex flex-col-reverse mt-6 lg:w-10/12 md:flex-row  md:mt-8 md:ml-8 rounded p-4 md:py-0 py-2  ">
      <div className="w-full lg:w-full space-y-4">
        {/* TOTAL PENDANAAN */}
        <div className="bg-no-repeat bg-cover bg-center  rounded-lg bg-white">
          <div className="grid shadow-md rounded-lg">
            <div className="p-4 justify-center rounded-lg h-[130px] flex flex-col space-y-4">
              <div className="lg:w-[480px]  flex items-center flex-row">
                <div className="pl-4 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-black font-normal text-base leading-7">
                      {previewData?.saham_code_jual}
                    </p>
                  </div>
                  <p className="text-[#828282] pt-3 text-sm font-semibold leading-6 ">
                    {previewData?.company_porto_jual}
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

export default SectionAjsa;
