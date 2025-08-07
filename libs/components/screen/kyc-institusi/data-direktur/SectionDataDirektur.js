import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";


const SectionDataDirektur = () => {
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
  const [isModalOpenKtp, setIsModalOpenKtp] = useState(false);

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
    router.push("/kyc-institusi/aset-profit");
  };
  const navigateBackAddress = () => {
    router.push("/kyc-institusi/dokumen-perusahaan");
  };
  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };

  const handleEnterKey = (event) => {
    if (event.key === "Enter") {
      navigateToAddress();
    }
  };

  const handleFileKtp = () => {
    fileInputRef.current.click();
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

  const removeSelectedFile = () => {
    setSelectedFile(null);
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

  const openModal = () => {
    setIsModalOpenKtp(true);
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
            Data Direktur Utama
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
              placeholder="Contoh: John Doe"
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
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kota Lahir{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Contoh: Jakarta"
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
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Tanggal Lahir{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="date"
              placeholder="Contoh: John Doe"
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
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nomor Handphone{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor Handphone"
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
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Email Direktur{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Email Direktur"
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
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Nomor KTP{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor KTP"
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


          <div className="rounded-lg pt-6 pb-2">
            <div className="flex justify-between pb-2">
              <p className="inline-flex text-black font-normal text-sm leading-6">
                Foto KTP{" "}
                <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                  *
                </span>
              </p>
            </div>
            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept=".png, .jpg, .jpeg, .pdf"
                onChange={handleFileUpload}
              />
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                {selectedFile ? (
                  <>
                    {selectedFile.type.startsWith("image/") ? (
                      <>
                        <div className="group relative">
                          <img
                            src={URL.createObjectURL(selectedFile)}
                            alt="Selected File"
                            className="w-40 h-40 object-cover object-center rounded-md"
                          />
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFile}
                          >
                            <img
                              src="/icon/trash.svg"
                              alt="Remove Icon"
                              className="w-4 h-4"
                            />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="group relative">
                        <div className="w-32 h-32 border justify-center flex flex-col border-graysy-3 rounded-md items-center bg-white">
                          <img
                            className="w-9 pt-2"
                            src="/icon/pdf.svg"
                            alt="icon file pdf"
                          />
                          <p className="pt-4 text-[#828282] truncate w-full p-1  font-normal leading-6 text-sm">
                            {selectedFile.name}
                          </p>
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFile}
                          >
                            <img
                              src="/icon/trash.svg"
                              alt="Remove Icon"
                              className="w-4 h-4"
                            />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <img src="/icon/Foto-Ktp.svg" alt="Icon-Image" />
                    <button
                      className="cursor-pointer border mt-4 rounded-md border-[#1E50AF]"
                      onClick={handleFileKtp}
                    >
                      <p className="text-[#1E50AF] py-1 inline-flex px-3 font-semibold text-sm leading-6">
                        <img
                          src="/icon/Camera.svg"
                          alt="Icon-Image"
                          className="pr-2"
                        />
                        Ambil Foto
                      </p>
                    </button>
                    <p className="pt-4 text-[#828282] font-normal leading-6 text-sm">
                      Maksimal Gambar 4Mb.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              NPWP{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor NPWP"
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
              Dokumen NPWP{" "}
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
              Unggah Foto Selfie{" "}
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
export default SectionDataDirektur;
