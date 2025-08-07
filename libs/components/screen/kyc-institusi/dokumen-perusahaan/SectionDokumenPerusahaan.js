import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const SectionDokumenPerusahaanInstitusi = () => {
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
  const [selectedFileName, setSelectedFileName] = useState(
    "Belum Ada File yang Diunggah"
  );
  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

//   const [formData, setFormData] = useState({
//     nama_lengkap: "",
//     jenis_kelamin: "",
//     status_perkawinan: "",
//     tempat_lahir: "",
//     tanggal_lahir: "",
//     kewarganegaraan: "",
//   });
//   const isFormValid = () => {
//     const {
//       nama_lengkap,
//       jenis_kelamin,
//       status_perkawinan,
//       tempat_lahir,
//       tanggal_lahir,
//       kewarganegaraan,
//     } = formData;

//     return (
//       nama_lengkap &&
//       jenis_kelamin &&
//       status_perkawinan &&
//       tempat_lahir &&
//       tanggal_lahir &&
//       kewarganegaraan &&
//       selectedOptions.length > 0
//     );
//   };
  const menuRef = useRef(null);
  const navigateToAddress = () => {
    router.push("/kyc-institusi/data-direktur");
  };
  const navigateBackAddress = () => {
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

//   useEffect(() => {
//     const storedData = localStorage.getItem("formData");
//     if (storedData) {
//       setFormData(JSON.parse(storedData));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("formData", JSON.stringify(formData));
//   }, [formData]);

//   const handleInputChange = (field, value) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       [field]: value,
//     }));
//   };

  const handleTextareaChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length <= 100) {
      setTextareaValue(newValue);
      localStorage.setItem("textareaValue", newValue);
    }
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

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setUploadedFile(file);
    if (file) {
      const allowedImageTypes = ["image/png", "image/jpg"];
      const allowedPdfTypes = ["application/pdf"];

      if (
        allowedImageTypes.includes(file.type) ||
        allowedPdfTypes.includes(file.type)
      ) {
        setSelectedFile(file);
        setSelectedFileName(file.name);
        console.log("Selected File:", file);
      } else {
        alert(
          "Invalid file type. Please upload a valid image (png, jpeg, jpg) or PDF file."
        );
      }
    }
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
          <NavItem icon="/icon/Bank.svg" text="5. Aset dan Profit" href="/kyc-institusi/aset-profit" />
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
            Dokumen Perusahaan
          </p>
       

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Dokumen NPWP Perusahaan{" "}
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

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              NPWP Perusahaan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Contoh: 32.162.152.3-412.000"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            //   value={formData.nama_lengkap}
            //   onChange={(e) =>
            //     handleInputChange("nama_lengkap", e.target.value)
            //   }
            />
            {/* {formData.nama_lengkap === "" && (
              <p className="text-red-500 text-xs mt-1">
                Nama perusahaan harus diisi
              </p>
            )} */}

            {/* {formData.nama_lengkap.length > isName.maxLength.value && (
              <p className="text-red-500 text-xs mt-1">
                {isName.maxLength.message}
              </p>
            )} */}
            {/* {formData.nama_lengkap.length < isName.minLength.value &&
              formData.nama_lengkap !== "" && (
                <p className="text-red-500 text-xs mt-1">
                  {isName.minLength.message}
                </p>
              )} */}
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              SK Kemenkumham{" "}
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
     
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
             Nomor Akta Pendirian{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor Akta Pendirian Perusahaan"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            //   value={formData.nama_lengkap}
            //   onChange={(e) =>
            //     handleInputChange("nama_lengkap", e.target.value)
            //   }
            />
            {/* {formData.nama_lengkap === "" && (
              <p className="text-red-500 text-xs mt-1">
                Nama perusahaan harus diisi
              </p>
            )} */}

            {/* {formData.nama_lengkap.length > isName.maxLength.value && (
              <p className="text-red-500 text-xs mt-1">
                {isName.maxLength.message}
              </p>
            )} */}
            {/* {formData.nama_lengkap.length < isName.minLength.value &&
              formData.nama_lengkap !== "" && (
                <p className="text-red-500 text-xs mt-1">
                  {isName.minLength.message}
                </p>
              )} */}
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Akta Pendirian{" "}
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

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Dokumen NIB{" "}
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

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Sertifikat Standar{" "}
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
        
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Surat Keterangan Domisili{" "}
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

          

          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackAddress}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={navigateToAddress}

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
export default SectionDokumenPerusahaanInstitusi;
