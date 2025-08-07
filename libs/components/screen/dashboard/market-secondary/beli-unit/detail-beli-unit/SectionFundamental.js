// Import necessary dependencies and styles
import React, { useEffect, useState } from "react";
import fundamentalBeliUnit from "/resources/market.json";

export default function SectionFundamental() {

  const [previewData, setPreviewData] = useState(null);
  useEffect(() => {
    setPreviewData(fundamentalBeliUnit?.detail_beli_saham?.fundamental[0]);
  }, []);

  return (
    <section className="md:px-8 lg:w-full py-6 px-4">
      <div className="grid grid-cols-3  border rounded-r-md rounded-l-md border-[#E0E0E0] ">
        {/* Grid Item 1 with Right Border */}
          <p className="text-black font-bold leading-7 pl-3 py-2">Indikator</p>
       
        <div className=" border border-[#E0E0E0] ">
          <p className="text-center text-[#828282] font-normal text-sm leading-6">
            Semester 1
          </p>
          <p className="text-center text-black text-sm font-bold leading-6">
            2024
          </p>
        </div>

        {/* Grid Item 3 */}
        <div className=" border-[#E0E0E0]">
          <p className="text-center text-[#828282] font-normal text-sm leading-6">
            Semester 1
          </p>

          <p className="text-center text-black text-sm font-bold leading-6">
            2024
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 py-2  border border-[#E0E0E0] px-2 ">
        <p className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-xs leading-7 pb-2">Sales Growth(YtD)<img src="/icon/Exclamation.svg"/></p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.sales_growth}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.sales_growth}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">GPS<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.gps}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.gps}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">OPM<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.opm}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.opm}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">NPM<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.npm}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.npm}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">Market Cap<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.market_cap}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.market_cap}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">PER<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.per}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.per}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">BVPS<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.bvps}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.bvps}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">PBV<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.pbv}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.pbv}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">ROA<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.roa}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.roa}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">ROE<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.roe}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.roe}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7 pb-2">EV/EBITDA<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.ebitda}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.ebitda}</p>

        <span className="pl-3 inline-flex text-[#828282] font-semibold md:text-base text-sm leading-7">Debt to Equity Ratio<img src="/icon/Exclamation.svg"/></span>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.debt}</p>
        <p className="text-center text-black font-semibold md:text-base leading-7 text-sm">{previewData?.debt}</p>

      </div>
    </section>
  );
}
