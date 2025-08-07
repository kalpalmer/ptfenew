import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const SectionJobPreview = () => {
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(false);
  const [dokumen, setDokumen] = useState(null);

  const navigateToJob = () => {
    router.push("/kyc/pekerjaan");
  };
  const toggleSectionVisibility = () => {
    setIsHidden(!isHidden);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/pekerjaan");
        const data = await res.json();
        setDokumen(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-[#F2F8FD] rounded mt-4">
      <div className="flex justify-between pt-6 px-6">
        <p className="text-black font-bold text-base pt-1 leading-7">
          Pekerjaan
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={navigateToJob}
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
              Pekerjaan
            </p>
            <p className="text-black font-normal text-base leading-7">{dokumen?.pekerjaan}</p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Kode Pajak
            </p>
            <p className="text-black font-normal text-base leading-7">{dokumen?.kode_pajak}</p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Pendapatan per Tahun
            </p>
            <p className="text-black font-normal text-base leading-7">
            {dokumen?.pendapatan_per_tahun}
            </p>
          </div>
          <div className="pt-4 pb-6 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Sumber Pendapatan
            </p>
            <p className="text-black font-normal text-base leading-7">
            {dokumen?.sumber_pendapatan}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default SectionJobPreview;
