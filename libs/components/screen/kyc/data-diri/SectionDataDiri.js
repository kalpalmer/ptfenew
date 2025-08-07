import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { tujuanInvestasi } from "models";
import { isName } from "helpers/validation";

const SectionDataDiri = () => {
  const router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    nama_lengkap: "",
    jenis_kelamin: "",
    status_perkawinan: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    kewarganegaraan: "",
    tujuan_investasi: [],
  });
  const isFormValid = () => {
    const {
      nama_lengkap,
      jenis_kelamin,
      status_perkawinan,
      tempat_lahir,
      tanggal_lahir,
      kewarganegaraan,
    } = formData;

    return (
      nama_lengkap &&
      jenis_kelamin &&
      status_perkawinan &&
      tempat_lahir &&
      tanggal_lahir &&
      kewarganegaraan &&
      selectedOptions.length > 0
    );
  };
  const menuRef = useRef(null);
  const navigateToAddress = () => {
    router.push("/kyc/alamat");
  };
  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };

  const handleEnterKey = (event) => {
    if (event.key === "Enter") {
      navigateToAddress();
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const storedData = localStorage.getItem("formData");
    if (storedData) {
      setFormData(JSON.parse(storedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleClickButton = async () => {
    try {
      if (isFormValid()) {
        const apiEndpoint = "/api/addItem";

        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            tujuan_investasi: selectedOptions,
          }),
        });

        if (response.ok) {
          console.log("Item added successfully!");
          navigateToAddress();
        } else {
          console.error("Failed to add item");
        }
      } else {
        alert("Mohon lengkapi semua input sebelum melanjutkan.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleOptionClick = (label) => {
    if (selectedOptions.includes(label)) {
      setSelectedOptions(selectedOptions.filter((option) => option !== label));
    } else {
      setSelectedOptions([...selectedOptions, label]);
    }
  };

  return (
    <section
      className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 p-4 md:py-0 py-4"
      onKeyDown={handleEnterKey}
    >
      
      <div className="lg:flex hidden lg:flex-col bg-[#1E50AF] shadow-lg w-[358px] rounded-l-xl">
        <div className="lg:flex lg:flex-col h-[700px] w-[358px] rounded-l-xl">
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
        <div className="px-6 flex flex-col ">
          <p className="text-[#4F4F4F] pt-10 font-semibold text-xl leading-8">
            Data Diri
          </p>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nama Lengkap{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Isi Nama Lengkap"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nama_lengkap}
              onChange={(e) =>
                handleInputChange("nama_lengkap", e.target.value)
              }
            />
            {formData.nama_lengkap === "" && (
              <p className="text-red-500 text-xs mt-1">
                Nama lengkap harus diisi
              </p>
            )}


            {formData.nama_lengkap.length < isName.minLength.value &&
              formData.nama_lengkap !== "" && (
                <p className="text-red-500 text-xs mt-1">
                  {isName.minLength.message}
                </p>
              )}
          </div>
          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black font-normal text-sm leading-6">
              Jenis Kelamin{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <div className="flex items-center space-x-2 pt-3">
              <input
                type="radio"
                id="pria"
                name="jenisKelamin"
                value={formData.jenis_kelamin}
                checked={formData.jenis_kelamin === "pria"}
                onChange={() => handleInputChange("jenis_kelamin", "pria")}
                className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
              />
              <label
                htmlFor="pria"
                className="text-black text-sm font-normal leading-6"
              >
                PRIA
              </label>

              <input
                type="radio"
                id="perempuan"
                name="jenisKelamin"
                value={formData.jenis_kelamin}
                checked={formData.jenis_kelamin === "perempuan"}
                onChange={() => handleInputChange("jenis_kelamin", "perempuan")}
                className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
              />

              <label
                htmlFor="perempuan"
                className="text-black text-sm font-normal leading-6"
              >
                PEREMPUAN
              </label>
            </div>
          </div>

          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black  font-normal text-sm leading-6">
              Status Perkawinan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <div className="flex items-center space-x-2 pt-3">
              <input
                type="radio"
                id="sudahNikah"
                name="sudahNikah"
                value={formData.status_perkawinan}
                checked={formData.status_perkawinan === "Sudah Nikah"}
                onChange={() =>
                  handleInputChange("status_perkawinan", "Sudah Nikah")
                }
                className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
              />
              <label htmlFor="sudahNikah" className="text-black text-sm">
                SUDAH NIKAH
              </label>

              <input
                type="radio"
                id="belumNikah"
                name="belumNikah"
                value={formData.status_perkawinan}
                checked={formData.status_perkawinan === "Belum Nikah"}
                onChange={() =>
                  handleInputChange("status_perkawinan", "Belum Nikah")
                }
                className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
              />
              <label htmlFor="belumNikah" className="text-black text-sm">
                BELUM NIKAH
              </label>
            </div>
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Tempat Lahir{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Tempat Lahir"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.tempat_lahir}
              onChange={(e) =>
                handleInputChange("tempat_lahir", e.target.value)
              }
            />
            {formData.tempat_lahir === "" && (
              <p className="text-red-500 text-xs mt-1">
                Tempat lahir harus diisi
              </p>
            )}

            {formData.tempat_lahir.length > isName.maxLength.value && (
              <p className="text-red-500 text-xs mt-1">
                {isName.maxLength.message}
              </p>
            )}
            {formData.tempat_lahir.length < isName.minLength.value &&
              formData.tempat_lahir !== "" && (
                <p className="text-red-500 text-xs mt-1">
                  {isName.minLength.message}
                </p>
              )}
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Tanggal Lahir{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="date"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.tanggal_lahir}
              onChange={(e) =>
                handleInputChange("tanggal_lahir", e.target.value)
              }
            />
            {formData.tanggal_lahir === "" && (
              <p className="text-red-500 text-xs mt-1">
                Tanggal lahir harus diisi
              </p>
            )}
          </div>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kewarganegaraan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Pilih yang Sesuai"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.kewarganegaraan}
              onChange={(e) =>
                handleInputChange("kewarganegaraan", e.target.value)
              }
            />
            {formData.kewarganegaraan === "" && (
              <p className="text-red-500 text-xs mt-1">
                Kewarganegaraan harus diisi
              </p>
            )}

            {formData.kewarganegaraan.length > isName.maxLength.value && (
              <p className="text-red-500 text-xs mt-1">
                {isName.maxLength.message}
              </p>
            )}
            {formData.kewarganegaraan.length < isName.minLength.value &&
              formData.kewarganegaraan !== "" && (
                <p className="text-red-500 text-xs mt-1">
                  {isName.minLength.message}
                </p>
              )}
          </div>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Tujuan Investasi{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClick}
            >
              <input
                type="text"
                placeholder="Pilih yang Sesuai"
                className="w-full text-black font-normal leading-6 text-sm rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
                value={selectedOptions.join(", ")}
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpen && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto  pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {tujuanInvestasi.map((item) => (
                  <label className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedOptions.includes(item.label)}
                      onChange={() => handleOptionClick(item.label)}
                      className="mr-2 text-[#1E50AF]"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="pt-6 ml-auto pb-7">
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={handleClickButton}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
const NavItem = ({ icon, text, href }) => {
  const router = useRouter();
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    setIsSelected(router.pathname === href);
  }, [router.pathname, href]);

  return (
    <Link href={{ pathname: href }}>
      <div
        className={`px-9 inline-flex pt-6 ${isSelected ? "bg-[#F3F8FC]" : ""}`}
      >
        <img src={icon} className="w-6 h-6" alt="icon" />
        <p className="text-white text-base font-bold leading-7 justify-center px-3">
          {text}
        </p>
      </div>
    </Link>
  );
};
export default SectionDataDiri;
