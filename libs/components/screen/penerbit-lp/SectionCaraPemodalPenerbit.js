import React from "react";

const SectionCaraPemodalPenerbit = ({}) => {
  return (
    <section className="mx-auto  max-w-7xl md:pt-28 pt-24">
      <h1 className="text-black font-bold leading-9 md:text-2xl text-base text-center">
        Cara Mendaftar Sebagai Pemodal
      </h1>
      <div className="grid grid-cols-1 md:mx-auto mx-6   md:grid-cols-2 gap-6 pt-12">
        <div className="relative  rounded-lg bg-white shadow-lg border">
          <div className="absolute -top-4 -left-4 bg-[#1E50AF] w-12 h-12 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold leading-10 text-2xl">
              1
            </span>
          </div>
          <div className="flex items-start">
            <img src="/icon/Usaha.svg" className="px-6 pt-6" />
            <div className="pt-6">
              <p className="text-black font-semibold leading-8 text-xl">
                Daftarkan Usaha
              </p>
              <p className="text-[#4F4F4F] font-normal pr-6 pt-6 pb-14 text-base leading-8">
                Daftarkan usaha Anda dengan mengirimkan seluruh dokumen yang
                dibutuhkan. Kami akan melakukan proses uji kelayakan terhadap
                pengajuan dana yang Anda kirimkan untuk menentukan lolos atau
                tidaknya ke tahap selanjutnya.
              </p>
            </div>
          </div>
        </div>
        <div className="relative  rounded-lg bg-white shadow-lg border">
          <div className="absolute -top-4 -left-4 bg-[#1E50AF] w-12 h-12 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold leading-10 text-2xl">
              2
            </span>
          </div>
          <div className="flex items-start">
            <img src="/icon/Dana.svg" className="px-6 pt-6" />
            <div className="pt-6">
              <p className="text-black font-semibold leading-8 text-xl">
                Mulai Menawarkan Efek dan Menggalang Dana
              </p>
              <p className="text-[#4F4F4F] font-normal pt-6 pr-6  pb-14 text-base leading-8">
                Jika Anda lolos proses uji kelayakan, Anda dapat memulai
                penggalangan dana dengan menawarkan efek selama maksimal 45
                hari. Hasil penggalangan dana akan disimpan di Escrow Account
                sampai penawaran efek selesai.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:mx-auto mx-6 h-max max-w-7xl md:grid-cols-2 gap-6 my-10 md:myt-6">
        <div className="relative  rounded-lg bg-white shadow-lg border">
          <div className="absolute -top-4 -left-4 bg-[#1E50AF] w-12 h-12 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold leading-10 text-2xl">
              3
            </span>
          </div>
          <div className="flex items-start">
            <img src="/icon/Ksei.svg" className="px-6 pt-6" />
            <div className="pt-6">
              <p className="text-black font-semibold leading-8 text-xl">
                Mendaftarkan Efek ke KSEI
              </p>
              <p className="text-[#4F4F4F] font-normal pr-6 pt-6 pb-14 text-base leading-8">
                Setelah pendanaan efek terpenuhi, Anda akan melakukan
                pendaftaran efek di Kustodian Sentral Efek Indonesia (KSEI). Tim
                Kami akan mendampingi Anda selama proses pendaftaran hingga efek
                diterbitkan.
              </p>
            </div>
          </div>
        </div>
        <div className="relative  rounded-lg bg-white shadow-lg border">
          <div className="absolute -top-4 -left-4 bg-[#1E50AF] w-12 h-12 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold leading-10 text-2xl">
              4
            </span>
          </div>
          <div className="flex items-start">
            <img src="/icon/Investasi.svg" className="px-6 pt-6" />
            <div className="pt-6">
              <p className="text-black font-semibold leading-8 text-xl">
                Terima Dana Investasi
              </p>
              <p className="text-[#4F4F4F] font-normal pt-6 pr-6  pb-14 text-base leading-8">
                Setelah efek diterbitkan, Propertree.id akan memproses
                pengiriman dana investasi dari escrow account langsung ke
                rekening perusahaan Anda. Dengan dana tersebut, Anda dapat mulai
                mengembangkan usaha Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCaraPemodalPenerbit;
