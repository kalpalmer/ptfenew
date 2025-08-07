import { useEffect, useState } from "react";
import { Buttons } from "../buttons";

export function Progress({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    // <div>
    //   <div className="flex items-center gap-4">
    //     <div className="grow h-2 rounded-full bg-[#E8E8E8] overflow-hidden">
    //       <span
    //         className="block bg-[#27AE60] h-2 rounded-full"
    //         style={{ width: `${(currentStep / total) * 100}%` }}
    //       />
    //     </div>
    //   </div>
    // </div>
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#E8E8E8] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Pengajuan Penawaran
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Informasi Detail
          </p>
        </div>
      </div>
    </div>
  );
}
export function ProgressDetail({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Informasi Detail
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : -
          </p>
        </div>
      </div>
    </div>
  );
}
export function ProgressBiodata({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Biodata
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Pajak dan Perizinan
          </p>
        </div>
      </div>
      <div className="bg-[#FFEBAC] rounded-lg p-4 mt-6">
        <p className="text-[#4F4F4F] text-sm leading-6 font-normal">
          Kriteria Penerbit yang Dapat Mendaftar :
        </p>
        <ul className="list-disc text-[#4F4F4F] text-sm leading-6 font-normal px-4">
          <li>Memiliki pendapatan minimal 1 Miliar</li>
        </ul>
        <br />
        <p className="text-[#4F4F4F] text-sm leading-6 font-normal">
          Propertree.id berkomitmen untuk menjaga kerahasiaan data perusahaan
          Anda. Propertree.id tidak pernah membagikan informasi yang didapat
          dengan pihak manapun tanpa persetujuan Anda.{" "}
        </p>
      </div>
      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
export function ProgressPajak({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Pajak dan Perizinan
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Penanggung Jawab
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
export function ProgressPenanggungJawab({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Penanggung Jawab
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Aset Perusahaan
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}

export function ProgressAset({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Aset Perusahaan
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Profit Perusahaan
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
export function ProgressProfit({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Profit Perusahaan
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Dokumen Perusahaan
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
export function ProgressDokumen({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Dokumen Perusahaan
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : Bank Perusahaan
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
export function ProgressBank({ current, total }) {
  const [currentStep, setCurrentStep] = useState(0);
  useEffect(() => {
    setCurrentStep(current);
  }, [current]);

  return (
    <div>
      <div className="bg-[#F2F8FD]  rounded-lg  border-opacity-[10%] items-center inline-flex w-full py-2 xl:py-3 p-4">
        <div className="flex flex-col items-end">
          <div className="grow w-10 h-10 rounded-full border-[4px] border-[#27AE60] flex justify-center items-center">
            <div className="absolute -ml-5 grow w-5 h-10 rounded-tl-full rounded-bl-full border-r-0 border-[4px] border-[#27AE60] flex justify-center items-center">
              <p className="text-xs font-medium text-primary pl-4 my-0.5 ">
                {currentStep}/{total}
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#333333] pl-4 font-bold md:text-base text-sm leading-7">
            Bank Perusahaan
          </p>
          <p className="text-[#4F4F4F] font-normal text-sm leading-6 pl-4">
            Selanjutnya : -
          </p>
        </div>
      </div>

      <p className="text-[#EB5757] text-sm leading-6 font-normal mt-6">
        * Wajib
      </p>
    </div>
  );
}
