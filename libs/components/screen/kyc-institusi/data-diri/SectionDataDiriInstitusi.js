import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { bidangUsaha, jenisPerusahaan } from "models";

const SectionDataDiriInstitusi = () => {
  const router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState([]);
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");
  const [isOpenKbli, setIsOpenKbli] = useState(false);
  const [isOpenUsaha, setIsOpenUsaha] = useState(false);
  const [isOpenBidang, setIsOpenBidang] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [selectedKbli, setSelectedKbli] = useState("");
  const [selectedUsaha, setSelectedUsaha] = useState("");
  const [selectedBidang, setSelectedBidang] = useState("");
  const menuRef = useRef(null);
  const [selectedFileName, setSelectedFileName] = useState(
    "Belum Ada File yang Diunggah"
  );
  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

  const [formData, setFormData] = useState({
    nama_perusahaan: "",
    logo_perusahaan: []

  });
  const isFormValid = () => {
    const {
      nama_perusahaan,
      logo_perusahaan,

    } = formData;

    return (
      nama_perusahaan &&
      logo_perusahaan


      // selectedOptions.length > 0
    );
  };

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleClickButton = async () => {
    try {
      if (isFormValid()) {
        const apiEndpoint = "/api/kyc-institusi/dataPerusahaan";
  
        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData), // Mengirimkan formData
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

  const navigateToAddress = () => {
    router.push("/kyc-institusi/alamat-perusahaan");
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

  const handleTextareaChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length <= 100) {
      setTextareaValue(newValue);
      localStorage.setItem("textareaValue", newValue);
    }
  };

  const handleOptionClick = (label) => {
    if (selectedOptions.includes(label)) {
      setSelectedOptions(selectedOptions.filter((option) => option !== label));
    } else {
      setSelectedOptions([...selectedOptions, label]);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];

    if (file) {
      const fileContent = await readFileAsBase64(file);
      const fileName = file.name;

      setSelectedFileName(fileName);

      try {
        const response = await fetch("/api/fileUpload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ file: fileContent, fileName: fileName }),
        });

        if (response.ok) {
          console.log("File uploaded successfully!");
        } else {
          console.error("Failed to upload file");
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const readFileAsBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        resolve(reader.result);
      };

      reader.onerror = (error) => {
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  };

  const truncateFileName = (fileName, maxLength) => {
    if (fileName.length > maxLength) {
      return fileName.substring(0, maxLength - 3) + "...";
    }
    return fileName;
  };

  const handleButtonClickKbli = () => {
    setIsOpenKbli(!isOpenKbli);
  };
  const handleButtonClickUsaha = () => {
    setIsOpenUsaha(!isOpenUsaha);
  };
  const handleButtonClickBidang = () => {
    setIsOpenBidang(!isOpenBidang);
  };

  const handleKbli = (selectedOption) => {
    setSelectedKbli(selectedOption);
    // setFormData((prevData) => ({
    //   ...prevData,
    //   sumber_pendapatan: selectedOption,
    // }));
    localStorage.setItem("selectedKbli", selectedOption);
  };
  const handleUsaha = (selectedOption) => {
    setSelectedUsaha(selectedOption);
    // setFormData((prevData) => ({
    //   ...prevData,
    //   sumber_pendapatan: selectedOption,
    // }));
    localStorage.setItem("selectedUsaha", selectedOption);
  };
  const handleBidang = (selectedOption) => {
    setSelectedBidang(selectedOption);
    // setFormData((prevData) => ({
    //   ...prevData,
    //   sumber_pendapatan: selectedOption,
    // }));
    localStorage.setItem("selectedBidang", selectedOption);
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
            text="1. Data Perusahaan"
            href="/kyc-institusi/data-perusahaan"
          />
          <NavItem
            icon="/icon/Location.svg"
            text="2. Alamat Perusahaan"
            href="/kyc-institusi/alamat-perusahaan"
          />
          <NavItem
            icon="/icon/File.svg"
            text="3. Dokumen Perusahaan"
            href="/kyc-institusi/dokumen-perusahaan"
          />
          <NavItem
            icon="/icon/Job.svg"
            text="4. Data Direktur"
            href="/kyc-institusi/data-direktur"
          />
          <NavItem
            icon="/icon/Bank.svg"
            text="5. Aset dan Profit"
            href="/kyc-institusi/aset-profit"
          />
          <NavItem
            icon="/icon/Signature.svg"
            text="6. Tanda Tangan"
            href="/kyc-institusi/signature"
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
            Data Perusahaan
          </p>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nama Perusahaan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              name="nama_perusahaan"
              placeholder="Contoh : PT. Propertree Investa Cendekia"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nama_perusahaan}
              onChange={(e) =>
                handleInputChange("nama_perusahaan", e.target.value)
              }
            />
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Logo Perusahaan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileUpload}
                value={selectedFile} 
              />
              <div
                className={`border-dashed flex justify-between items-center w-full p-2  border-[#BDBDBD] rounded-lg border ${
                  selectedFile ? "" : ""
                }`}
              >
                <span className="text-[#828282] font-normal text-sm leading-6 flex items-center">
                  <img src="/icon/Document.svg" alt="Icon-Image" />{" "}
                  {truncateFileName(selectedFileName, 30)}
                  {selectedFile && (
                    <img
                      src="/icon/Checklist.svg"
                      className="ml-2"
                      alt="Checklist-Icon"
                    />
                  )}
                </span>

                <button
                  className="cursor-pointer border rounded-md border-[#1E50AF]"
                  onClick={handleFileSelect}
                >
                  <p className="text-[#1E50AF] py-1 inline-flex px-3 font-semibold text-sm leading-6">
                    <img
                      src="/icon/Upload.svg"
                      alt="Icon-Image"
                      className="pr-2"
                    />
                    Unggah
                  </p>
                </button>
              </div>
              <p className="text-[#828282] font-normal text-sm leading-6">
                Jenis File yang Diterima: .pdf .png dan .jpg
              </p>
            </div>
          </div>
          <img src="/uploads/getart.jpg"/>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Deskripsi Singkat Perusahaan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <textarea
              value={textareaValue}
              onChange={handleTextareaChange}
              placeholder="Contoh: Jl. Angsana 1 Blok Annur No.44 RT.10 RW.3"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            />
            <div className="flex justify-between">
              <p className="text-[#828282] font-normal text-sm leading-6">
                Ini adalah teks bantuan
              </p>
              <p className="text-[#828282] text-end font-normal text-sm leading-6">
                {textareaValue.length}/100
              </p>
            </div>
          </div>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              KBLI(2020){" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>
            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickKbli}
            >
              <input
                type="text"
                value={selectedKbli}
                placeholder="Pilih KBLI(2020)"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpenKbli && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {sumberPendapatan.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleKbli(item.label);

                      setIsOpenKbli(false);
                    }}
                  >
                    {item.label}
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Bidang Usaha{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>
            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickBidang}
            >
              <input
                type="text"
                value={selectedBidang}
                placeholder="Pilih Bidang Usaha"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpenBidang && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {bidangUsaha.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleBidang(item.label);

                      setIsOpenBidang(false);
                    }}
                  >
                    {item.label}
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Jenis Perusahaan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>
            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickUsaha}
            >
              <input
                type="text"
                value={selectedUsaha}
                placeholder="Pilih Jenis Perusahaan"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpenUsaha && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {jenisPerusahaan.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleUsaha(item.label);

                      setIsOpenUsaha(false);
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
              Tanggal Didirikan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="date"
              placeholder="Contoh : PT. Propertree Investa Cendekia"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              onChange={(e) =>
                handleInputChange("nama_lengkap", e.target.value)
              }
            />
      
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
export default SectionDataDiriInstitusi;
