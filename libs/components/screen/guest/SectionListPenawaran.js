// import CardPendanaan from "@/libs/components/card/CardPendanaan";
// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import marketSecondary from "/pages/marketSecondary.json";

// const SectionListPenawaran = () => {
//   const router = useRouter();
//   const [showAll, setShowAll] = useState(false);
//   const [visibleData, setVisibleData] = useState([]);
//   const [jsonData, setJsonData] = useState(null);

//   useEffect(() => {
//     setJsonData(marketSecondary);
//     setVisibleData(marketSecondary?.jual_unit?.slice(0, 4));
//   }, []);

//   useEffect(() => {
//     if (showAll) {
//       setVisibleData(jsonData?.jual_unit || []);
//     } else {
//       setVisibleData(jsonData?.jual_unit?.slice(0, 4) || []);
//     }
//   }, [showAll, jsonData]);

//   return (
//     <section className="max-w-7xl bg-white mx-auto px-4 mt-16">
//       <h1 className="text-[#333333] text-[33px] font-semibold leading-[53px] text-center">
//         Pilih Penawaran
//       </h1>
//       <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6 my-10 md:my-12">
//         {visibleData?.map((item, index) => (
//           <CardPendanaan key={index} item={item} />
//         ))}
//       </div>

//       <div className="pb-6 justify-center flex">
//         <a href="/penawaran" target="_blank">
//           <button className="bg-white border-[#1E50AF] border rounded-md text-sm md:text-base font-semibold p-2 md:p-3 hover:bg-[#1E50AF] hover:text-white text-[#1E50AF]">
//             Lihat Lainnya
//           </button>
//         </a>
//       </div>
//     </section>
//   );
// };

// export default SectionListPenawaran;
