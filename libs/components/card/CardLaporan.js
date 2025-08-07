import React from "react";

const CardLaporanDetail = ({ item }) => {
  const isIncomeZero = parseFloat(item.income) === 0;
  return (
    <div className="justify-center rounded-lg flex flex-col space-y-4">
      <div className="rounded-md p-4 border flex border-[#F2F2F2]">
        <div className="md:flex md:justify-between grid grid-cols-1 w-full">
          <div>
            <p className="text-black font-semibold text-sm leading-6 pt-1 pl-3">{item.title}</p>
            <p className="text-[#828282] font-normal text-sm leading-6 pl-3">{item.date}</p>
          </div>
          <div className="md:ml-auto px-3 pt-4">
          <p className={`${item?.status === "Terverifikasi"
                    ? "bg-[#27AE60] text-white"
                    : item?.status === "Pendanaan Selesai"
                        ? "text-white bg-[#27AE60]"
                        : item?.status === "Pembayaran Telah Diterima"
                            ? "text-white bg-[#F2C94C]"
                            : item?.status === "Pembelian Dibatalkan"
                                ? "text-white bg-[#EB5757]"
                                : "text-white bg-[#EB5757]"
                    } font-normal text-sm leading-6 w-max px-1  ml-auto rounded-lg`}>
                    {item.status}
                </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardLaporanDetail;
