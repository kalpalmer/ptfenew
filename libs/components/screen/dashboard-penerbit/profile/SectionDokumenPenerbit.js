import { useEffect, useState } from "react";

const SectionDokumenPenerbit = () => {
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
      <div className="pt-3 text-sm md:text-base text-gray-500">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          <div>
            <p className="text-black font-normal leading-6 text-sm pb-2">
              Dokumen Akta Pendirian Usaha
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
            <p className="text-black font-normal leading-6 text-sm pb-2">
              Dokumen Akta Perubahan Terakhir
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
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          <div className="pt-6">
            <p className="text-black font-normal leading-6 text-sm pb-2">
              Dokumen SK Kemenkumham
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div className="pt-6">
            <p className="text-black font-normal leading-6 text-sm pb-2">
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
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          <div className="pt-6">
            <p className="text-black font-normal leading-6 text-sm pb-2">
              Dokumen SIUP/NIB
            </p>
            <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
              <img
                src="/icon/Dokumen.svg"
                alt="ktp"
                className="mx-auto  px-4 py-4"
              />
            </div>
          </div>
          <div className="pt-6">
            <p className="text-black font-normal leading-6 text-sm pb-2">
              KTP Direktur Utama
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
      <div className="bg-[#FFEBAC] rounded-lg mt-6">
        <p className="px-4 pt-4 text-[#4F4F4F] text-sm leading-6 font-normal">
          Untuk melakukan perubahan data diri, hubungi kami di
        </p>
        <p className="px-4 pb-4 text-sm leading-6">
          <span className="text-[#4F4F4F] font-bold">0821 1118 0602</span> atau{" "}
          <span className="text-[#4F4F4F] font-bold">
            support@propertree.id
          </span>
        </p>
      </div>
    </section>
  );
};

export default SectionDokumenPenerbit;
