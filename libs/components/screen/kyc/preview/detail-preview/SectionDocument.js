import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const SectionDocumentPreview = () => {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [isHidden, setIsHidden] = useState(false);
  const [dokumen, setDokumen] = useState(null);

  const handleFileSelect = () => {
    fileInputRef.current.click();
  };
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    console.log("Selected File:", file);
  };
  const navigateToDocument = () => {
    router.push("/kyc/dokumen");
  };
  const toggleSectionVisibility = () => {
    setIsHidden(!isHidden);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/dokumen");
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
        <p className="text-black font-bold text-base pt-1 leading-7">Dokumen</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={navigateToDocument}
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
              Nomor SID
            </p>
            <p className="text-black font-normal text-base leading-7">
              {dokumen?.nomor_sid}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Nomor KTP
            </p>
            <p className="text-black font-normal text-base leading-7">
              {dokumen?.nomor_ktp}
            </p>
          </div>
          <div className="pt-4 px-6">
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Nomor NPWP
            </p>
            <p className="text-black font-normal text-base leading-7">
              {dokumen?.nomor_npwp}
            </p>
          </div>

          <div className="rounded-lg pt-6 pb-2 px-6">
            <p className="pb-2 text-[#828282] font-normal text-sm leading-6">
              Foto KTP
            </p>
            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileUpload}
              />
              <div
                className="border-dashed flex justify-between items-center w-full p-2  border-[#BDBDBD] rounded-lg border"
                onClick={handleFileSelect}
              >
                <img src="/icon/Document.svg" alt="Icon-Image" />
                <input
                  type="file"
                  ref={fileInputRef}
                  placeholder="Belum Ada File yang Diunggah"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
                <p className="text-[#1E50AF] py-1 cursor-pointer inline-flex px-3 font-semibold text-sm leading-6">
                  Lihat File
                </p>
              </div>
              <p className="text-[#828282] font-normal text-sm leading-6">
                Jenis file yang diterima: pdf dan png
              </p>
            </div>
          </div>
          <div className="rounded-lg pt-6 pb-2 px-6">
            <p className="pb-2 text-[#828282] font-normal text-sm leading-6">
              Foto Selfie
            </p>

            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileUpload}
              />
              <div
                className="border-dashed flex justify-between items-center w-full p-2  border-[#BDBDBD] rounded-lg border"
                onClick={handleFileSelect}
              >
                <img src="/icon/Document.svg" alt="Icon-Image" />
                <input
                  type="file"
                  ref={fileInputRef}
                  placeholder="Belum Ada File yang Diunggah"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
                <p className="text-[#1E50AF] py-1 cursor-pointer inline-flex px-3 font-semibold text-sm leading-6">
                  Lihat File
                </p>
              </div>
              <p className="text-[#828282] font-normal text-sm leading-6">
                Jenis file yang diterima: pdf dan png
              </p>
            </div>
          </div>
          <div className="rounded-lg pt-6 pb-2 px-6">
            <p className="pb-2 text-[#828282] font-normal text-sm leading-6">
              Selfie dengan KTP
            </p>

            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileUpload}
              />
              <div
                className="border-dashed flex justify-between items-center w-full p-2  border-[#BDBDBD] rounded-lg border"
                onClick={handleFileSelect}
              >
                <img src="/icon/Document.svg" alt="Icon-Image" />
                <input
                  type="file"
                  ref={fileInputRef}
                  placeholder="Belum Ada File yang Diunggah"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
                <p className="text-[#1E50AF] py-1 cursor-pointer inline-flex px-3 font-semibold text-sm leading-6">
                  Lihat File
                </p>
              </div>
              <p className="text-[#828282] font-normal text-sm leading-6">
                Jenis file yang diterima: pdf dan png
              </p>
            </div>
          </div>
       
          <div className="rounded-lg py-6 px-6">
            <p className="pb-2 text-[#828282] font-normal text-sm leading-6">
              Foto NPWP
            </p>

            <div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileUpload}
              />
              <div
                className="border-dashed flex justify-between items-center w-full p-2  border-[#BDBDBD] rounded-lg border"
                onClick={handleFileSelect}
              >
                <img src="/icon/Document.svg" alt="Icon-Image" />
                <input
                  type="file"
                  ref={fileInputRef}
                  placeholder="Belum Ada File yang Diunggah"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
                <p className="text-[#1E50AF] py-1 cursor-pointer inline-flex px-3 font-semibold text-sm leading-6">
                  Lihat File
                </p>
              </div>
              <p className="text-[#828282] font-normal text-sm leading-6">
                Jenis file yang diterima: pdf dan png
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SectionDocumentPreview;
