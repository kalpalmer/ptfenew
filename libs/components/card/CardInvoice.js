"use client";

import { useRouter } from "next/navigation";

const CardInvoice = ({ idrValue }) => {
  const router = useRouter();
  return (
    <div
      className={`relative w-full md:max-w-md lg:max-w-lg min-h-screen px-3 mx-auto my-6 md:my-10`}
    >
      <div className="flex justify-center">
        <div className="flex flex-col">
          <button
            className="absolute w-8 h-8 p-1 bg-white rounded-full shadow-lg"
            onClick={() => router.push("/investasi/detail-investasi")}
          >
            {"<"}
          </button>
          <div className="flex flex-col mb-4 text-sm text-center text-gray-500">
            <p className="text-base font-medium text-black">
              Detail Pembayaran
            </p>
            <p>Transaction ID 1245698754562</p>
            {/* <p>{formatTanggal(detail?.timestamp).replace("pukul", "-")}</p> */}
          </div>
          {/* Card 1 */}
          <div className="relative w-full md:max-w-md lg:max-w-lg mx-auto px-4 py-5 bg-white border rounded-xl">
            <div className="flex flex-col ">
              <div className="space-y-3">
                <div className="flex justify-center">
                  <span className="text-center bg-[#FFF3D2] p-2 w-max text-[#A9501E] rounded-xl text-xs font-semibold">
                    Menunggu Pembayaran
                  </span>
                </div>
                <p className="text-sm text-center text-slate-500">
                  Total Pembayaran
                </p>
                <span className="bg-[#F7FAFC] p-3 w-max mx-auto rounded-lg flex justify-center gap-1">
                  {new Intl.NumberFormat("en-EN", {
                    style: "currency",
                    currency: "IDR",
                    currencyDisplay: "symbol",
                    minimumSignificantDigits: 3,
                  })
                    .format("12345678")
                    .replace("IDR", "Rp")}
                </span>
                <div className="p-2 border-2 border-[#DAE5EC] bg-[#F7FAFC] rounded-md">
                  <ul className="pl-6 text-xs md:text-[13px] break-normal list-disc list-outside">
                    <li>
                      Nama pemilik rekening harus sesuai dengan nama pemilik
                      akun, jika tidak transaksi akan ditolak.
                    </li>
                    <li>
                      Pastikan jumlah yang ditransfer sesuai sampai digit
                      terakhir agar proses verifikasi tidak terhambat.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full md:max-w-md lg:max-w-lg flex flex-col justify-center bg-white  border-[1px] rounded-lg mt-5">
            <div className="space-y-3">
              <p className="my-4 text-sm font-medium text-center text-gray-500">
                Transfer ke nomor rekening berikut :
              </p>
              <span className="mx-auto rounded-lg flex justify-center gap-1">
                <p className="text-xl font-semibold">7221907234</p>
              </span>
              <div className="flex justify-center ">
                <img
                  src="/logo/logo-bsi.png"
                  alt="bsi"
                  className="w-24"
                  loading="lazy"
                />
              </div>
              <p className="text-center text-sm md:text-base  text-slate-500">
                Bank Syariah Indonesia
                <br />
                a.n. PROPERTREE SUKSES BERSAMA
              </p>

              <div
                className="w-full px-4 py-6 mx-auto -mt-6 cursor-pointer"
                // onClick={() => setModals(true)}
              >
                <button className="flex items-center gap-3 mx-auto">
                  <div className="w-10 h-10 p-2 bg-[#F7FAFC]">
                    {/* <Image
                      src={"/icons/upload_file.svg"}
                      alt="receipt"
                      width={30}
                      height={30}
                    /> */}
                  </div>
                  <p className="text-base font-semibold ">
                    Upload Bukti Pembayaran
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardInvoice;
