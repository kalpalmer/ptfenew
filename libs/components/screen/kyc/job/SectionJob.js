import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { pekerjaan, sumberPendapatan } from "models";

const SectionJob = () => {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const menuRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenIncome, setIsOpenIncome] = useState(false);
  const [isOpenPajak, setIsOpenPajak] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");
  const [selectedIncome, setSelectedIncome] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [incomePerYear, setIncomePerYear] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [formData, setFormData] = useState({
    pekerjaan: "",
    kode_pajak: localStorage.getItem("kodePajak") || "",
    pendapatan_per_tahun: localStorage.getItem("pendapatanPerTahun") || "",
    dokumen_slip_gaji: "",
    sumber_pendapatan: "",
  })
  
  const [selectedFileName, setSelectedFileName] = useState(
    "Belum Ada File yang Diunggah"
  );
  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

  const navigateBackDoc = () => {
    router.push("/kyc/dokumen");
  };

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };
  const handleButtonClickIncome = () => {
    setIsOpenIncome(!isOpenIncome);
  };
  const handleButtonClickPajak = () => {
    setIsOpenPajak(!isOpenPajak);
  };

 
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsOpenIncome(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const storedJob = localStorage.getItem("selectedJob");
    if (storedJob) {
      setSelectedJob(storedJob);
    }
  }, []);

  useEffect(() => {
    const storedIncome = localStorage.getItem("selectedIncome");
    if (storedIncome) {
      setSelectedIncome(storedIncome);
    }
  }, []);
  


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

  // const handleFileUpload = async (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     setSelectedFile(file);
  //     setSelectedFileName(file.name);
  
  //     const formData = new FormData();
  //     formData.append("dokumen_slip_gaji", file);
  
  //     try {
  //       const response = await fetch("/api/upload", { // Ganti dengan endpoint API yang benar
  //         method: "POST",
  //         body: formData,
  //       });
  //       if (response.ok) {
  //         console.log("File uploaded successfully");
  //         // Lakukan tindakan tambahan setelah unggahan berhasil
  //       } else {
  //         console.error("Failed to upload file:", response.statusText);
  //       }
  //     } catch (error) {
  //       console.error("Error uploading file:", error);
  //     }
  //   }
  // };
  

  useEffect(() => {
    const storedIncomePerYear = localStorage.getItem("incomePerYear");
    if (storedIncomePerYear) {
      setIncomePerYear(storedIncomePerYear);
    }
  }, []);
  
  useEffect(() => {
    localStorage.setItem("kodePajak", formData.kode_pajak); 
  }, [formData.kode_pajak]);

  useEffect(() => {
    localStorage.setItem("pendapatanPerTahun", formData.pendapatan_per_tahun); 
  }, [formData.pendapatan_per_tahun]);


  const handleJobChange = (selectedOption) => {
    setSelectedJob(selectedOption);
    setFormData((prevData) => ({
      ...prevData,
      pekerjaan: selectedOption,
    }));
    localStorage.setItem("selectedJob", selectedOption);
  };


  useEffect(() => {
    const storedPekerjaan = localStorage.getItem("selectedJob");
    if (storedPekerjaan) {
      setSelectedJob(storedPekerjaan);
      setFormData((prevData) => ({
        ...prevData,
        pekerjaan: storedPekerjaan,
      }));
    }
  }, [])

  const handleIncomeChange = (selectedOption) => {
    setSelectedIncome(selectedOption);
    setFormData((prevData) => ({
      ...prevData,
      sumber_pendapatan: selectedOption,
    }));
    localStorage.setItem("selectedIncome", selectedOption);
  };


  useEffect(() => {
    const storedIncome = localStorage.getItem("selectedIncome");
    if (storedIncome) {
      setSelectedIncome(storedIncome);
      setFormData((prevData) => ({
        ...prevData,
        sumber_pendapatan: storedIncome,
      }));
    }
  }, [])

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleNextButtonClick = async () => {
    try {
      const response = await fetch("/api/pekerjaan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        router.push("/kyc/bank");
      } else {
        console.error("Failed to add data:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const truncateFileName = (fileName, maxLength) => {
    if (fileName.length > maxLength) {
      return fileName.substring(0, maxLength - 3) + '...';
    }
    return fileName;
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
            Pekerjaan
          </p>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Pekerjaan{" "}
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
                value={selectedJob}
                placeholder="Pilih Pekerjaan"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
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
                {pekerjaan.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleJobChange(item.label);

                      setIsOpen(false);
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
              Kode Pajak{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickPajak}
            >
              <input
                type="text"
                placeholder="Masukan Kode Pajak"
                value={formData.kode_pajak}
                onChange={(e) =>
                  handleInputChange("kode_pajak", e.target.value)
                }
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
            </div>
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Pendapatan per Tahun{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Rp 0"
              value={formData.pendapatan_per_tahun}
              onChange={(e) =>
                handleInputChange("pendapatan_per_tahun", e.target.value)
              }
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            />
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Dokumen Slip Gaji{" "}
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

          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Sumber Pendapatan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>
            <div
              className="relative cursor-pointer"
              onClick={handleButtonClickIncome}
            >
              <input
                type="text"
                value={selectedIncome}
                placeholder="Pilih Pekerjaan"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpenIncome && (
              <div
                ref={menuRef}
                className="z-20 absolute overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {sumberPendapatan.map((item) => (
                  <label
                    key={item.value}
                    className="pt-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-semibold leading-6 cursor-pointer"
                    onClick={() => {
                      handleIncomeChange(item.label);

                      setIsOpenIncome(false);
                    }}
                  >
                    {item.label}
                  </label>
                ))}
              </div>
            )}
          </div>


          <div className="bg-[#FFEBAC] rounded-lg mt-6 p-3 text-[#4F4F4F] text-sm font-normal leading-6">
            <p>
              *Jika penghasilan Anda kurang dari Rp 500.000.000,00 / tahun, maka
              maksimal investasi Anda sebesar 5% dari total penghasilan / tahun
            </p>
            <p>
              **Jika penghasilan Anda lebih dari Rp 500.000.000,00 / tahun, maka
              maksimal investasi Anda sebesar 10% dari total penghasilan / tahun
            </p>
            <p>
              ***Saya menjamin bahwa informasi yang saya cantumkan diatas adalah
              benar dan sap bertanggung jawab atas segala konsekuensi yang
              terjadi di kemudian hari, serta memiliki kemampuan analisis risiko
              terhadap saham Penerbit dan memenuhi kriteria Pemodal sesuai
              peraturan yang berlaku.
            </p>
          </div>
          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackDoc}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={handleNextButtonClick}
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

export default SectionJob;
