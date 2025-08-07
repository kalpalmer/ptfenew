import { useEffect, useState } from "react";

const SectionDataDirektur = () => {
  const [dokumenProfile, setDokumenProfile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/dokumen");
        const data = await res.json();
        setDokumenProfile(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="p-4 md:p-8 ">
      <div className="pt-6 text-sm md:text-base text-gray-500">
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Lengkap
          </p>
          <p className="text-black font-normal text-base leading-7">Suharja</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tanggal Lahir
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tempat Lahir
          </p>
          <p className="text-black font-normal text-base leading-7">Sidoarjo</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor KTP
          </p>
          <p className="text-black font-normal text-base leading-7">
            32020805049190003
          </p>
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Foto KTP
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/illustration/ktp.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Foto Selfie
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/illustration/selfie.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
        <div className="my-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">NPWP</p>
          <p className="text-black font-normal text-base leading-7">
            09.254.294.3-407.000
          </p>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-3">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Foto NPWP
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/illustration/npwp.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
        <div className="my-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Data Riwayat Hidup Pengurus
          </p>
          <p className="text-black font-normal text-base leading-7">
            document.pdf
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionDataDirektur;
