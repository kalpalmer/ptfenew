
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import previewJualUnit from "/resources/market.json";

const SectionDetailSaham = ({}) => {
  const [visibleDataPreview, setVisibleDataPriview] = useState([]);
  const [jsonData, setJsonData] = useState(null);
  const router = useRouter();
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    setJsonData(previewJualUnit);
    setVisibleDataPriview(previewJualUnit?.preview_jual_unit);
    setPreviewData(previewJualUnit?.preview_jual_unit[0]);
  }, []);

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row md:ml-6 lg:h-auto md:mt-12 rounded p-4 md:py-0 py-4 mt-8">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg pb-6">
        {previewData && (
          <div className="grid md:grid-cols-2 gap-4 grid-cols-1 pt-6 px-6 pb-6">
            <div className="border p-4 rounded-md">
              <p className="text-[#828282] text-base leading-6 font-normal">
                Nilai Portofolio
              </p>
              <p className="text-black md:text-lg font-normal leading-7 pt-2">
                <span className="text-[#BDBDBD]">IDR</span>{" "}
                {previewData?.nilai_portofolio}
              </p>
            </div>
            <div className="border p-4 rounded-md">
              <p className="text-[#828282] text-base leading-6 font-normal">
                Saldo Saya
              </p>
              <p className="text-black md:text-lg font-normal leading-7 pt-2">
                <span className="text-[#BDBDBD]">IDR </span>
                {previewData?.saldo_saya}
              </p>
            </div>
          </div>
        )}
        {previewData && (
          <div className="grid md:grid-cols-2 gap-4 grid-cols-1 px-6">
            <div className="border p-4 rounded-md">
              <p className="text-[#828282]  text-base leading-6 font-normal">
                Beli Pending
              </p>
              <p className="text-black md:text-lg font-normal leading-7 pt-2">
                <span className="text-[#BDBDBD]">IDR</span>{" "}
                {previewData?.beli_pending}
              </p>
            </div>
            <div className="border p-4 rounded-md">
              <p className="text-[#828282]  text-base leading-6 font-normal">
                Jual Pending
              </p>
              <p className="text-black md:text-lg font-normal leading-7 pt-2">
                <span className="text-[#BDBDBD]">IDR</span>{" "}
                {previewData?.jual_pending}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SectionDetailSaham;
