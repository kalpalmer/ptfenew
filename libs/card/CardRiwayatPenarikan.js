import React from "react";

const CardRiwayatPenarikan = ({ item }) => {
    return (
        <div className=" justify-center rounded-lg flex flex-col space-y-4">
            <div className="rounded-md p-4 border border-[#F2F2F2]">
                <p className="text-sm text-[#828282] font-normal leading-6">{item.date}</p>
                <p className="text-[#4F4F4F] text-sm leading-6 font-normal pt-5">Jumlah Penarikan</p>
                <div className="flex justify-between">
                    <p className="text-black text-sm leading-6 font-semibold pt-2">
                        IDR {item.nominal}
                    </p>
                    <p className={`${item?.status === "Berhasil"
                        ? "bg-[#27AE60] text-white"
                        : item?.status === "Pending"
                            ? "text-white bg-[#F2C94C]"
                            : "text-white bg-[#EB5757]"
                        } font-normal text-sm leading-6 w-max px-2 py-1 rounded-lg`}>
                        {item.status}
                    </p>
                </div>

            </div>

        </div>
    );
};

export default CardRiwayatPenarikan;