import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const SectionPersonalDataPreview = () => {
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(false);
  const [personalData, setPersonalData] = useState(null);

  const navigateToPersonalData = () => {
    router.push("/kyc/data-diri");
  };
  const toggleSectionVisibility = () => {
    setIsHidden(!isHidden);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/addItem");
        const data = await res.json();
        setPersonalData(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-[#F2F8FD] rounded mt-6">
      <div className="flex justify-between pt-6 px-6">
        <p className="text-black whitespace-nowrap font-bold text-base pt-1 leading-7">
          Data Diri
        </p>
        <div className="flex  justify-end gap-4">
          <button
            onClick={navigateToPersonalData}
            className="cursor-pointer  border mb-4 rounded-md border-[#1E50AF]"
          >
            <p className="text-[#1E50AF] py-1 inline-flex px-3 font-semibold text-sm leading-6">
              <img src="/icon/UbahIcon.svg" alt="Icon-Image" className="pr-2" />
              Ubah
            </p>
          </button>
          <button
            onClick={toggleSectionVisibility}
            className="cursor-pointer border mb-4 rounded-md border-[#1E50AF]"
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
              Nama Lengkap
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.nama_lengkap}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Jenis Kelamin
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.jenis_kelamin}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Status Perkawinan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.status_perkawinan}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Tempat Lahir
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.tempat_lahir}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Tanggal Lahir
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.tanggal_lahir}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              kewarganegaraan
            </p>
            <p className="text-black font-normal text-base leading-7">
              {personalData?.kewarganegaraan}
            </p>
          </div>
          {personalData?.tujuan_investasi && (
            <ul className="pt-4 pb-6 px-6">
             <p className="text-[#4F4F4F] font-normal text-sm leading-6">
             Tujuan Investasi
            </p>
                {personalData.tujuan_investasi.map((goal, index) => (
                  <li key={index} className="text-black font-normal text-base leading-7">
                    {goal}
                  </li>
                ))}
              </ul>
            )}
        </>
      )}
    </div>
  );
};

export default SectionPersonalDataPreview;
