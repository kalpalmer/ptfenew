import { pemodal } from "models";
import React from "react";

export default function SectionPemodal() {
  return (
    <section className="max-w-7xl mx-auto md:pt-11">
      <div className="border border-[#EAEEFF] bg-[#F9FBFF] rounded-lg">
        <h1 className="text-[#1E50AF] md:text-xl text-base font-bold leading-6 md:py-8 px-6">
          Penerbit
        </h1>

        <div className="col-span-12 flex flex-nowrap overflow-x-auto scrollbar-hide pt-4">
          <table className=" w-full text-left mx-6">
            <thead>
              <tr className="border-b-4 py-4 border-[#D0D4E7]">
                <th className="font-card  p-2 text-[#0F2857] text-base font-semibold leading-5">
                  JENIS
                </th>
                <th className="font-card p-2 text-[#0F2857] md:pl-[430px] pl-0 md:pr-5 text-base font-semibold leading-5">
                  BESARAN
                </th>
                <th>
                  <nobr className="font-card p-2 text-[#0F2857] md:pl-6 pk-0 text-base font-semibold leading-5">
                    KETERANGAN
                  </nobr>
                </th>
              </tr>
            </thead>
            <tbody >
              {pemodal.map((item, index) => (
                <tr className="text-[#0F2857] text-sm font-semibold leading-5 border-b border-b-[#D0D4E7] ">
                  <td className="font-card whitespace-nowrap  text-base font-normal leading-6">
                    {item.jenis}
                  </td>
                  <td>
                    <nobr className="font-card md:pl-[430px] pl-0 p-2 text-base font-normal leading-6">
                      {item.besaran}
                    </nobr>
                  </td>
                  <td className="font-card p-2 text-base font-normal leading-6">
                    {item.keterangan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        <p className="text-[#828282] text-sm font-semibold leading-5 pt-3 md:pb-[140px] pb-7 px-2">
            * Nominal dapat berubah sewaktu-waktu mengikuti kebijakan dan peraturan terkait yang berlaku
        </p>
    </section>
  );
}
