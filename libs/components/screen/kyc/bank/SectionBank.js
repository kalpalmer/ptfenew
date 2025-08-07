import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { namaBank } from "models";

const SectionBank = () => {
  const router = useRouter();
  const menuRef = useRef(null);
  const [selectedBank, setSelectedBank] = useState("");
  const [isOpenBank, setIsOpenBank] = useState(false);
  const [formData, setFormData] = useState({
    nama_bank: "",
    nama_pemilik: "",
    nomor_rekening: "",
    ibu_kandung: "",
    nama_ahli_waris: "",
    hubungan_ahli_waris: "",
  });

  const navigateBackJob = () => {
    router.push("/kyc/pekerjaan");
  };

  const handleButtonClickBank = () => {
    setIsOpenBank(!isOpenBank);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpenBank(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const savedData = localStorage.getItem("bankFormData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bankFormData", JSON.stringify(formData));
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleBankChange = (selectedOption) => {
    setSelectedBank(selectedOption);
    setFormData((prevData) => ({
      ...prevData,
      nama_bank: selectedOption,
    }));
    localStorage.setItem("selectedBank", selectedOption);
  };

  useEffect(() => {
    const storedBank = localStorage.getItem("selectedBank");
    if (storedBank) {
      setSelectedBank(storedBank);
      setFormData((prevData) => ({
        ...prevData,
        nama_bank: storedBank,
      }));
    }
  }, []);

  const navigateToSignature = async () => {
    try {
      const response = await fetch("/api/bank", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        router.push("/kyc/tanda-tangan");
      } else {
        console.error("Failed to add data:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 p-4 md:py-0 py-4">
      <div className="lg:flex hidden lg:flex-col bg-[#1E50AF] shadow-lg  w-[358px]  rounded-l-xl">
        <div className="lg:flex lg:flex-col   h-[700px] w-[358px] rounded-l-xl">
          <NavItem
            icon="/icon/User.svg"
            text="1. Data Diri"
            href="/kyc/data-diri"
          />
          <NavItem
            icon="/icon/Location.svg"
            text="2. Alamat"
            href="/kyc/alamat"
          />
          <NavItem
            icon="/icon/File.svg"
            text="3. Dokumen"
            href="/kyc/dokumen"
          />
          <NavItem
            icon="/icon/Job.svg"
            text="4. Pekerjaan"
            href="/kyc/pekerjaan"
          />
          <NavItem icon="/icon/Bank.svg" text="5. Bank" href="/kyc/bank" />
          <NavItem
            icon="/icon/Signature.svg"
            text="6. Tanda Tangan"
            href="/kyc/tanda-tangan"
          />
          <NavItem
            icon="/icon/Preview.svg"
            text="Preview"
            href="/kyc/pratinjau"
          />
        </div>
      </div>
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-r">
        <div className="px-6 flex flex-col">
          <p className="text-[#4F4F4F] pt-10 font-semibold text-xl leading-8">
            Bank
          </p>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nama Bank{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickBank}
            >
              <input
                type="text"
                value={selectedBank}
                placeholder="Pilih Kota"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpenBank && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto  pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {namaBank.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleBankChange(item.label);
                      setIsOpenBank(false);
                    }}
                  >
                    {item.label}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nama Pemilik{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nama Pemilik"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nama_pemilik}
              onChange={(e) =>
                handleInputChange("nama_pemilik", e.target.value)
              }
            />
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nomor Rekening{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor Rekening"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nomor_rekening}
              onChange={(e) =>
                handleInputChange("nomor_rekening", e.target.value)
              }
            />
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Ibu Kandung{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Nama Ibu Kandung"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.ibu_kandung}
              onChange={(e) => handleInputChange("ibu_kandung", e.target.value)}
            />
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nama Ahli Waris{" "}
            </p>
            <input
              type="text"
              placeholder="Nama Ahli Waris"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nama_ahli_waris}
              onChange={(e) =>
                handleInputChange("nama_ahli_waris", e.target.value)
              }
            />
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Hubungan Ahli Waris{" "}
            </p>
            <input
              type="text"
              placeholder="Hubungan Ahli Waris"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.hubungan_ahli_waris}
              onChange={(e) =>
                handleInputChange("hubungan_ahli_waris", e.target.value)
              }
            />
          </div>
          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackJob}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={navigateToSignature}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
const NavItem = ({ icon, text, href }) => (
  <Link href={{ pathname: href }}>
    <div className="px-9 inline-flex pt-6">
      <img src={icon} className="w-6 h-6" alt="icon" />
      <p className="text-white text-base font-bold leading-7 justify-center px-3">
        {text}
      </p>
    </div>
  </Link>
);

export default SectionBank;
