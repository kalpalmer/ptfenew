import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const SectionBankPreview = () => {
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(false);
  const [bank, setBank] = useState(null);

  const navigateToBank = () => {
    router.push("/kyc/bank");
  };
  const toggleSectionVisibility = () => {
    setIsHidden(!isHidden);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/bank");
        const data = await res.json();
        setBank(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-[#F2F8FD] rounded mt-4">
      <div className="flex justify-between pt-6 px-6">
        <p className="text-black font-bold text-base pt-1 leading-7">Bank</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={navigateToBank}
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
              Nama Bank
            </p>
            <p className="text-black font-normal text-base leading-7">
              {bank?.nama_bank}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Nama Pemilik
            </p>
            <p className="text-black font-normal text-base leading-7">
              {bank?.nama_pemilik}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Nomor Rekening
            </p>
            <p className="text-black font-normal text-base leading-7">
              {bank?.nomor_rekening}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Ibu Kandung
            </p>
            <p className="text-black font-normal text-base leading-7">
              {bank?.ibu_kandung}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
             Nama Ahli Waris
            </p>
            <p className="text-black font-normal text-base leading-7">
              {bank?.nama_ahli_waris}
            </p>
          </div>
          <div className="pt-4 pb-6 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Hubungan Ahli Waris
            </p>
            <p className="text-black font-normal text-base leading-7">
            {bank?.hubungan_ahli_waris}

            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default SectionBankPreview;
