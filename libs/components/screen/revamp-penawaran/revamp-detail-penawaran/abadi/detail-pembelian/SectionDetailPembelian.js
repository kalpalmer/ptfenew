import CardPortfolio from "@/libs/components/card/CardPortfolio";
import CardRiwayatPenarikan from "@/libs/components/card/CardRiwayatPenarikan";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "react-feather";

const SectionDetailPembelian = ({
  saham,
  dividen,
  investasi,
  lembar,
  unit,
  total,
  admin,
  jumlah,
}) => {
  const router = useRouter();
  const [seeMore, setSeeMore] = useState(false);

  return (
    <section className="flex  md:pl-24 pt-16 w-full lg:w-[1200px] md:mt-20 md:ml-8 rounded p-4  py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-lg">
        <div className="pt-8 px-6 flex flex-col ">
          <p className="text-[#4D4D4D] md:text-lg text-sm font-bold leading-6">
            Detail Pembelian
          </p>
        </div>
        <div className="pt-4 flex flex-col px-6">
          <p className="text-[#828282] text-sm leading-6 font-normal">
            Nama Saham
          </p>
          <p className="text-[#4F4F4F] text-sm font-bold leading-6">{saham}</p>
          <p className="text-[#828282] text-sm leading-6 font-normal pt-4">
            Periode Dividen
          </p>
          <p className="text-[#4F4F4F] text-sm font-bold leading-6">
            {dividen}
          </p>
          <p className="text-[#828282] text-sm leading-6 font-normal pt-4">
            Jenis Investasi
          </p>
          <p className="text-[#4F4F4F] text-sm font-bold leading-6">
            {investasi}
          </p>
          <div className="flex flex-col">
            <div>
              <div
                className="flex pt-6 px-2 items-center justify-between cursor-pointer"
                onClick={() => {
                  setSeeMore(!seeMore);
                }}
              >
                <p className="text-[#4D4D4D] text-sm font-bold leading-6">
                  Detail Pembayaran
                </p>
                <ChevronDown
                  className={`flex items-center w-5 h-5 ml-auto cursor-pointer text-slate-500 ${seeMore ? "rotate-180" : ""
                    }`}
                  onClick={() => {
                    setSeeMore(!seeMore);
                  }}
                />
              </div>
              {seeMore && (
                <div className="space-y-5 pt-6">
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                     Harga Per Lembar
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      IDR {lembar}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Total Unit yang Dibeli
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      {unit}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                     Total Investasi
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      IDR {total}
                    </p>
                  </div>
                  <div className="flex">
                    <p className="text-[#828282] font-normal text-sm leading-6">
                      Biaya Admin
                    </p>
                    <p className="text-[#4F4F4F] tex-base leading-7 font-semibold  ml-auto">
                      {admin}
                    </p>
                  </div>
                  <hr className="border border-[#E0E0E0]"/>
                </div>
              )}
            </div>
          </div>
        </div>
            <div className="flex justify-between pt-8 pb-4 px-6">
            <p className="text-[#4F4F4F] md:text-base text-sm font-normal leading-7">Total Pembayaran</p>
            <p className="text-[#4F4F4F] md:text-xl font-semibold leading-8">IDR {jumlah}</p>
            </div>
      </div>
    </section>
  );
};

export default SectionDetailPembelian;
