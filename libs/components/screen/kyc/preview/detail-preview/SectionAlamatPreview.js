import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const SectionAlamatPreview = () => {
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(false);
  const [alamat, setAlamat] = useState(null);

  const navigateToAddress = () => {
    router.push("/kyc/alamat");
  };
  const toggleSectionVisibility = () => {
    setIsHidden(!isHidden);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/alamat");
        const data = await res.json();
        setAlamat(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-[#F2F8FD] rounded mt-4">
      <div className="flex justify-between pt-6 px-6">
        <p className="text-black font-bold text-base pt-1 leading-7">Alamat</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={navigateToAddress}
            className="cursor-pointer border mb-4 rounded-md border-[#1E50AF]"
          >
            <p className="text-[#1E50AF] py-1 inline-flex px-3 font-semibold text-sm leading-6">
              <img src="/icon/UbahIcon.svg" alt="Icon-Image" className="pr-2" />
              Ubah
            </p>
          </button>
          <button
            className="cursor-pointer border mb-4 rounded-md border-[#1E50AF]"
            onClick={toggleSectionVisibility}
          >
            <p className="text-[#1E50AF] py-1 inline-flex px-1 font-semibold text-sm leading-6">
              {isHidden ? "Tampilkan" : "Sembunyikan"}
            </p>
          </button>
        </div>
      </div>
      {!isHidden && (
        <>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Alamat Lengkap Sesuai KTP
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.alamat_lengkap_ktp}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Provinsi
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.provinsi}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Kabupaten/Kota
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kota}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Kecamatan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kecamatan}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Kelurahan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kelurahan}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Kode Pos
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kode_pos}
            </p>
          </div>
          
          
        </>
      )}
      {!isHidden && alamat && (
        <>
            <div className="pt-4 px-6">
              <p className="text-[#4F4F4F] font-normal text-sm leading-6">
                Alamat Lengkap Sesuai Domisili
              </p>
              <p className="text-black font-normal text-base leading-7">
                {alamat?.alamat_lengkap_domisili}
              </p>
            </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
             Provinsi
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.provinsi_domisili}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
            Kota
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kota_domisili}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
            Kecamatan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kecamatan_domisili}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
            Kecamatan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kelurahan_domisili}
            </p>
          </div>
          <div className="pt-4 pb-6 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
            Kode Pos
            </p>
            <p className="text-black font-normal text-base leading-7">
              {alamat?.kode_pos_domisili}
            </p>
          </div>
          
        </>
      )}
     
    </div>
  );
};

export default SectionAlamatPreview;
