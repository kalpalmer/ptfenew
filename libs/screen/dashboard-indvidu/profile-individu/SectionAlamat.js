import { useEffect, useState } from "react";

const SectionAlamat = () => {
  const [alamatProfile, setAlamatProfile] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/alamat");
        const data = await res.json();
        setAlamatProfile(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="pt-3 md:p-6 p-4 w-full">
      <div className="text-sm md:text-base text-gray-500">
        {/* Profile Picture */}
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Alamat Lengkap Sesuai KTP
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.alamat_lengkap_ktp}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Provinsi
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.provinsi}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kabupaten/Kota
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kota}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kecamatan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kecamatan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kelurahan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kelurahan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kode Pos
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kode_pos}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Alamat Lengkap Sesuai Domisili
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.alamat_lengkap_domisili}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Provinsi
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.provinsi_domisili}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kecamatan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kecamatan_domisili}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kelurahan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kelurahan_domisili}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kode Pos
          </p>
          <p className="text-black font-normal text-base leading-7">
            {alamatProfile?.kode_pos_domisili}
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionAlamat;
