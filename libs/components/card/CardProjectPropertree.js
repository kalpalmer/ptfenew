import { useRouter } from "next/navigation";
import { useState } from "react";

const LoadingBar = ({ percent }) => {
  return (
    <div className="relative pt-1">
      <div className="flex h-2  overflow-hidden text-xs bg-[#F2F2F2] rounded">
        <div
          style={{ width: `${percent}%` }}
          className="flex flex-col text-center whitespace-nowrap rounded-8 text-white justify-center bg-[#1E50AF]"
        ></div>
      </div>
    </div>
  );
};

const CardProjectPropertree = ({
  title,
  tempat,
  type,
  percent,
  collect,
  needs,
  invest,
  grade,
  duration,
  roi,
  status,
  unit,
  hari,
  tanggal,
  kupon,
}) => {
  const [selectedFile, setSelectedFile] = useState(null);

  const router = useRouter();

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  const saveFileToLocalStorage = () => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const fileContent = e.target.result;
        localStorage.setItem("uploadedPDF", fileContent);
        alert("Data Pengajuan Proyek telah diterima");
        router.push("/dashboard/my-project");
      };
      reader.readAsDataURL(selectedFile);
    } else {
      alert("Please select a PDF file before saving.");
    }
  };

  return (
    <div>
      <div className={` flex flex-col space-y-4 px-6 pt-28 w-full lg:w-[500px]`}>
        {/* CARD 1 */}
        <div className="flex flex-row items-center justify-between gap-2">
          <div className="space-y-2 text-sm md:text-base">
            <p className="bg-[#1E50AF] text-white rounded-3xl font-normal md:text-sm inline-block px-2 py-1">
              {status}
            </p>
            <h3 className="text-black md:text-xl font-semibold leading-8">
              {title}
            </h3>
            <p className="text-[#828282] md:text-base leading-7 font-semibold text-sm">
              {tempat}
            </p>
          </div>  
        </div>
        {/* ROW 1 */}
        <div className="flex flex-col space-y-2 pt-4">
          <div className="flex justify-between">
            <p className="text-[#EB5757] md:text-base font-semibold leading-7 text-sm">
              {unit} Unit Tersisa
            </p>
            <p className="text-[#828282] font-bold text-sm leading-6">
              {hari} Tersisa
            </p>
          </div>
          <div>
            <LoadingBar percent={percent} />
          </div>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-1">
              <p className="text-[#4F4F4F] md:text-base leading-7 font-normal">
                Terkumpul{" "}
                <span className="font-bold md:text-base leading-7">
                  IDR {collect}
                </span>
              </p>
            </div>
            <p className="text-black text-sm md:text-base font-medium">
              {percent}%
            </p>
          </div>
        </div>
        {/* ROW 2 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-1 pt-3">
            <p className="text-[#828282] font-semibold text-sm leading-6">
              Total Penawaran
            </p>
            <p className="text-black font-semibold md:text-xl leading-8">
             IDR {needs}
            </p>
          </div>
        </div>
        {/* ROW 3 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-1 pt-3">
            <p className="text-[#828282] font-semibold text-sm leading-6">
              Tenggat Waktu
            </p>
            <p className="text-black md:text-base font-semibold leading-7">
              {tanggal}
            </p>
          </div>
          <div className="flex flex-col space-y-1 pt-3">
            <p className="text-[#828282] font-semibold text-sm leading-6">
              Periode Dividen
            </p>
            <p className="text-black md:text-base font-semibold leading-7">
              {kupon}
            </p>
          </div>
          
        </div>
        {/* ROW 4 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-1 pt-3">
            <p className="text-[#828282] font-semibold text-sm leading-6">
              Kode Saham
            </p>
            <p className="text-black md:text-base font-semibold leading-7">
            {tempat}
            </p>
          </div>
          <div className="flex flex-col space-y-1 pt-3">
            <p className="text-[#828282] font-semibold text-sm leading-6">
              Minimal Saham
            </p>{" "}
            <p className="text-black md:text-base font-semibold leading-7">
              IDR {invest}
            </p>
          </div>
          
        </div>

        {/* <div className="flex flex-row items-center gap-2">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            style={{ display: "none" }}
            id="pdfFileInput"
          />
          {selectedFile ? (
            <>
              {" "}
              <button
                className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full mx-auto"
                onClick={saveFileToLocalStorage}
              >
                Lanjutkan
              </button>
            </>
          ) : (
            <>
              <label
                htmlFor="pdfFileInput"
                className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-full  mx-auto cursor-pointer text-center"
              >
                Upload Pengajuan
              </label>
            </>
          )}
          <br />
          <img
            className="w-10 h-10 p-2 shadow-xl rounded-lg"
            src="/icon/ic_share.png"
          />
        </div>
        {selectedFile && <p>File Uploaded : {selectedFile.name}</p>} */}
      </div>
    </div>
  );
};

export default CardProjectPropertree;
