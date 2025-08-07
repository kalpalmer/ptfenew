import { useEffect, useState } from "react";

const SectionDataDiri = () => {
  const [bankProfile, setBankProfile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/bank");
        const data = await res.json();
        setBankProfile(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section className=" p-4 md:p-8">
      <div className="pt-3 text-sm md:text-base text-gray-500">
        <div className="mb-3 ">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Bank
          </p>
          <p className="text-black font-normal text-base leading-7">
            {bankProfile?.nama_bank}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Pemilik
          </p>
          <p className="text-black font-normal text-base leading-7">
            {bankProfile?.nama_pemilik}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor Rekening
          </p>
          <p className="text-black font-normal text-base leading-7">
            {bankProfile?.nomor_rekening}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Ibu Kandung
          </p>
          <p className="text-black font-normal text-base leading-7">
            {" "}
            {bankProfile?.ibu_kandung}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Ahli Waris
          </p>
          <p className="text-black font-normal text-base leading-7">
            {bankProfile?.nama_ahli_waris}
          </p>
        </div>
        <div>
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Hubungan Ahli Waris
          </p>
          <p className="text-black font-normal text-base leading-7">
            {bankProfile?.hubungan_ahli_waris}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionDataDiri;
