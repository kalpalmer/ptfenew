import React, { useEffect, useState } from "react";
import { ChevronDown, Clipboard } from "react-feather";

const CardCaraTransfer = ({
    transaksi,
    status,
    bank,
    totalUnit,
    totalInvestasi,
    biayaAdmin,
    time,
}) => {
    const [seeMore, setSeeMore] = useState(false);

    const CopyText = ({ text }) => {
        const handleCopy = () => {
            navigator.clipboard.writeText(text);
        };
        return (
            <>
                <input type="text" value={text} readOnly hidden />
                <button
                    onClick={handleCopy}
                    className="flex text-base text-[#2948B9] gap-1 ml-1 items-center"
                >
                    Salin <Clipboard className="w-5 h-5 text-[#2948B9] font-medium leading-5" />
                </button>
            </>
        );
    };
    let text = transaksi;

    return (

        <section className="flex flex-col-reverse lg:w-4/12  md:flex-row lg:h-auto md:mt-6 rounded p-4 md:py-0 py-4 mt-4">
            <div className="bg-white lg:w-full w-full bg-no-repeat shadow-md rounded-lg">
                <div className="p-6 flex flex-col space-y-4">
                    <p className="text-[#4D4D4D] font-semibold text-xl leading-8">
                        Cara Transfer
                    </p>
                </div>
                <hr className="mx-6 pb-6 border-[#E0E0E0]" />

                <div className="mx-7 pb-8 ">
                    <div className="flex flex-col ">
                        <div>
                            <div
                                className="flex items-center justify-between cursor-pointer"
                                onClick={() => {
                                    setSeeMore(!seeMore);
                                }}
                            >
                                <p className="text-[#828282]   text-sm leading-6 font-normal">
                                    ATM Mandiri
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
                                <div className="space-y-4 pt-6">
                                    <ul className="font-normal text-[#333333] text-base list-decimal list-outside pl-6">
                                        <li className="pb-2">
                                            Masukan kartu ATM dan PIN
                                        </li>
                                        <li className="pb-2">
                                            Pilih menu"Bayar/Beli"
                                        </li>
                                        <li className="pb-2">
                                            Pilih menu "Lainnya", hingga menemukan menu "Multipayment"
                                        </li>
                                        <li className="pb-2">
                                            Masukan kode Biller Propertree(88708),lalu pilih benar
                                        </li>
                                        <li className="pb-2">
                                            Masukkan "Nomor Virtual Account" Propertre, lalu pilih tombol Benar
                                        </li>
                                        <li className="pb-2">
                                            Masukan angka "1" untuk memilih tagihan,lalu pilih tombol Iya
                                        </li>
                                        <li className="pb-2">
                                            Angka muncul konfirmasi pembayaran, lalu pilih tombol Iya
                                        </li>
                                        <li className="pb-2">
                                            Simpan struk sebagai bukti pembayaran Anda
                                        </li>

                                    </ul>


                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CardCaraTransfer;
