import { useEffect, useState } from "react";

const SectionDokumenPerusahaan = () => {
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
            NPWP Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Dokumen NPWP Perusahaan
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Surat Keterangan Domisili
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Akta Pendirian
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
        <div className="my-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor Akta Pendirian
          </p>
          <p className="text-black font-normal text-base leading-7">
            09.254.294.3-407.000
          </p>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 ">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              SK Pendirian
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Akta Perubahan Anggaran Dasar
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              SK Kemenkumham Peruabahan Anggaran
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-3">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Akta Perubahan Susunan Direksi
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              SK Kemenkumham Perubahan Susunan
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Dokumen NIB
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-3">
          <div>
            <p className="text-[#828282] font-normal leading-6 text-sm pb-2">
              Sertifikat Standar
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionDokumenPerusahaan;
