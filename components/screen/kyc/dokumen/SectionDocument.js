import ModalKtp from "@/libs/components/modals/ModalKtp";
import ModalSelfie from "@/libs/components/modals/ModalSelfie";
import ModalSelfieKtp from "@/libs/components/modals/ModalSelfieKtp";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { File } from "react-feather";

const SectionDocument = () => {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const fileInputRefSelfie = useRef(null);
  const fileInputRefSelfieKtp = useRef(null);
  const fileInputRefSelfieNpwp = useRef(null);
  const [isModalOpenKtp, setIsModalOpenKtp] = useState(false);
  const [isModalOpenSelfie, setIsModalOpenSelfie] = useState(false);
  const [isModalOpenSelfieKtp, setIsModalOpenSelfieKtp] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFileSelfie, setSelectedFileSelfie] = useState(null);
  const [selectedFileSelfieKtp, setSelectedFileSelfieKtp] = useState(null);
  const [selectedFileSelfieNpwp, setSelectedFileSelfieNpwp] = useState(null);
  const [selectedSid, setSelectedSid] = useState("");

  const [formData, setFormData] = useState({
    nomor_sid: "",
    nomor_ktp: "",
    nomor_npwp: "",
  })
  const handleFileKtp = () => {
    fileInputRef.current.click();
  };
  const handleFileSelectFile = () => {
    fileInputRefSelfie.current.click();
  };
  const handleFileSelectFileKtp = () => {
    fileInputRefSelfieKtp.current.click();
  };
  const handleFileSelectFileNpwp = () => {
    fileInputRefSelfieNpwp.current.click();
  };

  const navigateToJob = () => {
    router.push("/kyc/pekerjaan");
  };
  const navigateBackAddress = () => {
    router.push("/kyc/alamat");
  };

  const openModal = () => {
    setIsModalOpenKtp(true);
  };

  const closeModal = () => {
    setIsModalOpenKtp(false);
  };
  const openModalSelfie = () => {
    setIsModalOpenSelfie(true);
  };

  const closeModalSelfie = () => {
    setIsModalOpenSelfie(false);
  };
  const openModalSelfieKtp = () => {
    setIsModalOpenSelfieKtp(true);
  };

  const closeModalSelfieKtp = () => {
    setIsModalOpenSelfieKtp(false);
  };

 
  const removeSelectedFile = () => {
    setSelectedFile(null);
  };
  const removeSelectedFileSelfie = () => {
    setSelectedFileSelfie(null);
  };
  const removeSelectedFileSelfieKtp = () => {
    setSelectedFileSelfieKtp(null);
  };
  const removeSelectedFileSelfieNpwp = () => {
    setSelectedFileSelfieNpwp(null);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const allowedImageTypes = ["image/png", "image/jpeg", "image/jpg"];
      const allowedPdfTypes = ["application/pdf"];

      if (allowedImageTypes.includes(file.type)) {
        setSelectedFile(file);
        console.log("Selected Image File:", file);
      } else if (allowedPdfTypes.includes(file.type)) {
        setSelectedFile(file);
        console.log("Selected PDF File:", file);
      } else {
        alert(
          "Invalid file type. Please upload a valid image (png, jpeg, jpg) or PDF file."
        );
      }
    }
  };

  const handleFileUploadSelfie = (e) => {
    const files = e.target.files[0];

    if (files) {
      const allowedImageTypes = ["image/png", "image/jpeg", "image/jpg"];
      const allowedPdfTypes = ["application/pdf"];

      if (allowedImageTypes.includes(files.type)) {
        setSelectedFileSelfie(files);
        console.log("Selected Image File:", files);
      } else if (allowedPdfTypes.includes(files.type)) {
        setSelectedFileSelfie(files);
        console.log("Selected PDF File:", files);
      } else {
        alert(
          "Invalid file type. Please upload a valid image (png, jpeg, jpg) or PDF file."
        );
      }
    }
  };

  const handleFileUploadSelfieKtp = (e) => {
    const filess = e.target.files[0];

    if (filess) {
      const allowedImageTypes = ["image/png", "image/jpeg", "image/jpg"];
      const allowedPdfTypes = ["application/pdf"];

      if (allowedImageTypes.includes(filess.type)) {
        setSelectedFileSelfieKtp(filess);
        console.log("Selected Image File:", filess);
      } else if (allowedPdfTypes.includes(filess.type)) {
        setSelectedFileSelfieKtp(filess);
        console.log("Selected PDF File:", filess);
      } else {
        alert(
          "Invalid file type. Please upload a valid image (png, jpeg, jpg) or PDF file."
        );
      }
    }
  };
  const handleFileUploadSelfieNpwp = (e) => {
    const filesss = e.target.files[0];

    if (filesss) {
      const allowedImageTypes = ["image/png", "image/jpeg", "image/jpg"];
      const allowedPdfTypes = ["application/pdf"];

      if (allowedImageTypes.includes(filesss.type)) {
        setSelectedFileSelfieNpwp(filesss);
        console.log("Selected Image File:", filesss);
      } else if (allowedPdfTypes.includes(filesss.type)) {
        setSelectedFileSelfieNpwp(filesss);
        console.log("Selected PDF File:", filesss);
      } else {
        alert(
          "Invalid file type. Please upload a valid image (png, jpeg, jpg) or PDF file."
        );
      }
    }
  };

  useEffect(() => {
    const storedData = localStorage.getItem("formData");
    if (storedData) {
      setFormData(JSON.parse(storedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const handleSidChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleClickButton = async () => {
    try {
      const apiEndpoint = "/api/dokumen";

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
      } else {
        console.error("Failed to add item");
      }

      navigateToJob();
    } catch (error) {
      console.error(error);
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
            Dokumen
          </p>
          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Nomor SID (Opsional){" "}
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor SID"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nomor_sid}
              onChange={(e) =>
                handleSidChange("nomor_sid", e.target.value)
              }
            />
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Bila Memiliki SID selama 2 Tahun, Anda Bisa Berinvestasi Tanpa
              Batas
            </p>
          </div>

          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Nomor KTP{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor KTP"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
              value={formData.nomor_ktp}
              onChange={(e) =>
                handleSidChange("nomor_ktp", e.target.value)
              }
            />
          </div>

          <div className="rounded-lg pt-6 pb-2">
            <div className="flex justify-between pb-2">
              <p className="inline-flex text-black font-normal text-sm leading-6">
                Foto KTP{" "}
                <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                  *
                </span>
              </p>
              <p
                className=" text-[#1E50AF] font-semibold text-sm leading-6 hover:bg-[#F3F8FC] hover:rounded-md cursor-pointer"
                onClick={openModal}
              >
                Tutorial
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

          {/* Foto dengan selfie */}
          <div className="rounded-lg pt-6 pb-2">
            <div className="flex justify-between pb-2">
              <p className="inline-flex text-black font-normal text-sm leading-6">
                Foto Selfie{" "}
                <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                  *
                </span>
              </p>
              <p
                className=" text-[#1E50AF] font-semibold text-sm leading-6 hover:bg-[#F3F8FC] hover:rounded-md cursor-pointer"
                onClick={openModalSelfie}
              >
                Tutorial
              </p>
            </div>
            <div>
              <input
                type="file"
                ref={fileInputRefSelfie}
                style={{ display: "none" }}
                accept=".png, .jpg, .jpeg, .pdf"
                onChange={handleFileUploadSelfie}
              />
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                {selectedFileSelfie ? (
                  <>
                    {selectedFileSelfie.type.startsWith("image/") ? (
                      <>
                        <div className="group relative">
                          <img
                            src={URL.createObjectURL(selectedFileSelfie)}
                            alt="Selected File"
                            className="w-40 h-40 object-cover object-center rounded-md"
                          />
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfie}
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
                            {selectedFileSelfie.name}
                          </p>
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfie}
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
                    <img src="/icon/Selfie.svg" alt="Icon-Image" />
                    <button
                      className="cursor-pointer border mt-4 rounded-md border-[#1E50AF]"
                      onClick={handleFileSelectFile}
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

          <div className="rounded-lg pt-6 pb-2">
            <div className="flex justify-between pb-2">
              <p className="inline-flex text-black font-normal text-sm leading-6">
                Selfie dengan KTP{" "}
                <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                  *
                </span>
              </p>
              <p
                className=" text-[#1E50AF] font-semibold text-sm leading-6 hover:bg-[#F3F8FC] hover:rounded-md cursor-pointer"
                onClick={openModalSelfieKtp}
              >
                Tutorial
              </p>
            </div>
            <div>
              <input
                type="file"
                ref={fileInputRefSelfieKtp}
                style={{ display: "none" }}
                onChange={handleFileUploadSelfieKtp}
              />
               <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                {selectedFileSelfieKtp ? (
                  <>
                    {selectedFileSelfieKtp.type.startsWith("image/") ? (
                      <>
                        <div className="group relative">
                          <img
                            src={URL.createObjectURL(selectedFileSelfieKtp)}
                            alt="Selected File"
                            className="w-40 h-40 object-cover object-center rounded-md"
                          />
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfieKtp}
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
                            {selectedFileSelfieKtp.name}
                          </p>
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfieKtp}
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
                    <img src="/icon/SelfieKtp.svg" alt="Icon-Image" />
                    <button
                      className="cursor-pointer border mt-4 rounded-md border-[#1E50AF]"
                      onClick={handleFileSelectFileKtp}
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

          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Nomor NPWP{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              placeholder="Masukan Nomor NPWP"
              value={formData.nomor_npwp}
              onChange={(e) =>
                handleSidChange("nomor_npwp", e.target.value)
              }
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            />
          </div>

          <div className="rounded-lg pt-6 pb-2">
            <p className="inline-flex text-black font-normal text-sm leading-6 pb-2">
              Foto NPWP{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <div>
              <input
                type="file"
                ref={fileInputRefSelfieNpwp}
                style={{ display: "none" }}
                accept=".png, .jpg, .jpeg, .pdf"
                onChange={handleFileUploadSelfieNpwp}
              />
              <div className="border-dashed flex flex-col items-center w-full p-8 border-[#BDBDBD] rounded-lg border">
                {selectedFileSelfieNpwp ? (
                  <>
                    {selectedFileSelfieNpwp.type.startsWith("image/") ? (
                      <>
                        <div className="group relative">
                          <img
                            src={URL.createObjectURL(selectedFileSelfieNpwp)}
                            alt="Selected File"
                            className="w-40 h-40 object-cover object-center rounded-md"
                          />
                          <button
                            className="absolute top-1 right-1 transition opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfieNpwp}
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
                            {selectedFileSelfieNpwp.name}
                          </p>
                          <button
                            className="absolute top-1 right-1 transition  opacity-0 group-hover:opacity-100"
                            onClick={removeSelectedFileSelfieNpwp}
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
                    <img src="/icon/NPWPIcon.svg" alt="Icon-Image" />
                    <button
                      className="cursor-pointer border mt-4 rounded-md border-[#1E50AF]"
                      onClick={handleFileSelectFileNpwp}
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
          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackAddress}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={handleClickButton}
            >
              Selanjutnya
            </button>
          </div>
        </div>
        {isModalOpenKtp && <ModalKtp onClose={closeModal} />}
        {isModalOpenSelfieKtp && (
          <ModalSelfieKtp onClose={closeModalSelfieKtp} />
        )}
        {isModalOpenSelfie && <ModalSelfie onClose={closeModalSelfie} />}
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

export default SectionDocument;
