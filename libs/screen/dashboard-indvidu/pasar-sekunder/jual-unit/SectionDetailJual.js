import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import previewJualUnit from "/resources/market.json";

export default function SectionDetailJual() {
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
    <section className="pt-8">
      <div className="bg-white shadow-400 border md:rounded-lg">
        <div className="my-4 flex flex-col">
          {previewData && (
            <div className="grid md:grid-cols-2 grid-cols-1 md:px-6 px-3 md:gap-4 gap-2 md:mb-6 mb-2">
              <div className="border p-4 rounded-md">
                <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                  Nilai Portofolio
                </p>
                <p className="text-black md:text-lg text-base font-normal leading-7 md:pt-2 pt-1">
                  <span className="text-[#BDBDBD]">IDR</span>{" "}
                  {previewData?.nilai_portofolio}
                </p>
              </div>
              <div className="border p-4 rounded-md">
                <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                  Saldo Saya
                </p>
                <p className="text-black md:text-lg text-base font-normal leading-7 md:pt-2 pt-1">
                  <span className="text-[#BDBDBD]">IDR </span>
                  {previewData?.saldo_saya}
                </p>
              </div>
            </div>
          )}
          {previewData && (
            <div className="grid md:grid-cols-2 grid-cols-1 md:px-6 px-3 md:gap-4 gap-2 ">
              <div className="border p-4 rounded-md">
                <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                  Beli Pending
                </p>
                <p className="text-black md:text-lg text-base font-normal leading-7 md:pt-2 pt-1">
                  <span className="text-[#BDBDBD]">IDR</span>{" "}
                  {previewData?.beli_pending}
                </p>
              </div>
              <div className="border p-4 rounded-md">
                <p className="text-[#828282] md:text-base text-sm leading-6 font-normal">
                  Jual Pending
                </p>
                <p className="text-black md:text-lg text-base font-normal leading-7 md:pt-2 pt-1">
                  <span className="text-[#BDBDBD]">IDR</span>{" "}
                  {previewData?.jual_pending}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
