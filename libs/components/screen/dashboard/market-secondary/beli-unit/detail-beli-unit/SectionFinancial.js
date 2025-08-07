import { useEffect, useState } from "react";
import financialBeliUnit from "/resources/market.json";

export default function SectionFinancial() {
  const [previewData, setPreviewData] = useState(null);
  useEffect(() => {
    setPreviewData(financialBeliUnit?.detail_beli_saham?.laporan_keuangan[0]);
  }, []);

  return (
    <div className=" lg:w-full bg-no-repeat shadow-md rounded-lg pb-6">
      <div className="grid md:grid-cols-2 gap-4 grid-cols-1 pt-6  px-6 pb-6">
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">
            Net Income
          </p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span>{" "}
            {previewData?.net_income}
          </p>
        </div>
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">
            Sales Revenue
          </p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span>{" "}
            {previewData?.sales_revenue}
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 grid-cols-1 px-6 pb-6">
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">PER</p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span> {previewData?.per}
          </p>
        </div>
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">EPS</p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span> {previewData?.eps}
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 grid-cols-1 px-6 pb-6">
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">
            Dividen Yield
          </p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span> {previewData?.dividen_yield}
          </p>
        </div>
        <div className="border p-4 rounded-md">
          <p className="text-[#828282] text-sm font-normal leading-6">DPS</p>
          <p className="text-black md:text-base font-normal leading-7">
            <span className="text-[#BDBDBD]">IDR</span> {previewData?.dps}
          </p>
        </div>
      </div>
    </div>
  );
}
