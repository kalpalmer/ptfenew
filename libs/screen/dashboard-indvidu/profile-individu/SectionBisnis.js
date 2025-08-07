import { useEffect, useState } from "react";

const SectionBisnis = () => {
  const [pekerjaanProfile, setPekerjaanProfile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/pekerjaan");
        const data = await res.json();
        setPekerjaanProfile(data);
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
            Pekerjaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {pekerjaanProfile?.pekerjaan}
          </p>
        </div>
        <div className="mb-3 ">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kode Pajak
          </p>
          <p className="text-black font-normal text-base leading-7">
            {pekerjaanProfile?.kode_pajak}
          </p>
        </div>
        <div className="mb-3 ">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Pendapatan per Tahun
          </p>
          <p className="text-black font-normal text-base leading-7">
            {pekerjaanProfile?.pendapatan_per_tahun}
          </p>
        </div>
        <div>
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Sumber Pendapatan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {pekerjaanProfile?.sumber_pendapatan}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionBisnis;
