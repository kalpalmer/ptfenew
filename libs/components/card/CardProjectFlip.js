import { useRouter } from "next/navigation";
import { useState } from "react";

const CardProjectFlip = ({
  title,
  locations,
  type,
  percent,
  collect,
  needs,
  invest,
  grade,
  duration,
  roi,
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
      <div
        className={`bg-white flex flex-col shadow-xl rounded-xl space-y-4 px-6 py-8 w-full lg:w-[500px]`}
      >
        {/* CARD 1 */}
        <div className="flex flex-row items-center justify-between gap-2">
          <div className="space-y-2 text-sm md:text-base">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-gray-500">{locations}</p>
          </div>
          <span className="bg-gray-300 px-2 py-1 rounded-full text-center font-semibold text-gray-600 text-sm md:text-base">
            {type}
          </span>
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />
        {/* ROW 1 */}
        <div className="flex flex-col space-y-2 pt-6">
          <div>
            <hr className="border-4 border-gray-300 rounded-full w-full" />
          </div>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-1">
              <img alt="time" src="/icon/icon-time.png" className="w-5" />
              <p className="text-black text-sm md:text-base font-medium">
                Progress Pendanaan
              </p>
            </div>
            <p className="text-black text-sm md:text-base font-medium">
              {percent}%
            </p>
          </div>
        </div>
        {/* ROW 2 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Dana Terkumpul
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {collect}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Kebutuhan Dana
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {needs}
            </p>
          </div>
        </div>
        {/* ROW 3 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Minimal Investasi
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              IDR {invest}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Grade
            </p>
            <p className="text-end text-black text-sm md:text-base font-medium">
              {grade}
            </p>
          </div>
        </div>
        {/* ROW 4 */}
        <div className="flex flex-row justify-between">
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Durasi
            </p>
            <p className="text-black text-sm md:text-base font-medium">
              {duration}
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="text-gray-400 text-xs md:text-base font-medium">
              Estimasi ROI (per tahun)
            </p>
            <p className="text-end text-black text-sm md:text-base font-medium">
              {roi}%
            </p>
          </div>
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />

        <div className="flex flex-row items-center gap-2">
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
        {selectedFile && <p>File Uploaded : {selectedFile.name}</p>}
      </div>
    </div>
  );
};

export default CardProjectFlip;
