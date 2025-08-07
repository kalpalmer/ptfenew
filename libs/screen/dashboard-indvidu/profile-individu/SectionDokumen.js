import { useEffect, useState } from "react";

const SectionDokumen = () => {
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
      <div className="pt-3 p text-sm md:text-base text-gray-500">
        <div className="mb-3 ">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor SID
          </p>
          <p className="text-black font-normal text-base leading-7">
            {dokumenProfile?.nomor_sid}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor KTP
          </p>
          <p className="text-black font-normal text-base leading-7">
            {dokumenProfile?.nomor_ktp}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <p className="text-black font-normal leading-6 text-sm pb-2">
            Foto KTP
          </p>
          <p className="text-black font-normal leading-6 text-sm pb-2">
            Foto Selfie
          </p>
          <p className="text-black font-normal leading-6 text-sm pb-2">
            Foto Selfie dengan KTP
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
            <img
              src="/illustration/ktp.svg"
              alt="ktp"
              className="mx-auto  px-4 py-4"
            />
          </div>
          <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
            <img
              src="/illustration/selfie.svg"
              alt="ktp"
              className="mx-auto  px-4 py-4"
            />
          </div>
          <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
            <img
              src="/illustration/selfie-ktp.svg"
              alt="ktp"
              className="mx-auto  px-4 py-4"
            />
          </div>
          <div className="mt-3">
            <p className="text-[#828282] font-normal text-sm leading-6 ">
              Nomor NPWP
            </p>
            <p className="text-black font-normal text-base leading-7">
            {dokumenProfile?.nomor_npwp}

            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3  gap-4 pt-3">
          <p className="text-black font-normal leading-6 text-sm pb-2">
            Foto NPWP
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border-dashed border border-[#BDBDBD] rounded px-4 py-4">
            <img
              src="/illustration/npwp.svg"
              alt="ktp"
              className="mx-auto  px-4 py-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionDokumen;
