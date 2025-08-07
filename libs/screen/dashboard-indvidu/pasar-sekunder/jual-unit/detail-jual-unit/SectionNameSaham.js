import React, { useEffect, useState } from "react";
import modalJualUnit from "/resources/market.json";
import { useRouter } from "next/router";

export default function SectionNameSaham() {
  const router = useRouter();
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    setPreviewData(modalJualUnit?.portofolio_jual_unit[0]);
  }, []);
  return (
    <section>
      <div className="bg-white shadow-400 mt-8 border md:rounded-lg">
        <div className=" flex flex-col">
          <div className="grid rounded-lg">
            <div className=" justify-center rounded-lg h-[130px] flex flex-col">
              <div className="lg:w-[480px] flex items-center flex-row">
                <div className="pl-6 flex flex-col">
                  <div className="items-center flex flex-row gap-1">
                    <p className="text-black font-normal text-base leading-7">
                      {previewData?.saham_code_jual || "N/A"}
                    </p>
                  </div>
                  <p className="text-[#828282] pt-3 text-sm font-semibold leading-6">
                    {previewData?.company_porto_jual || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
