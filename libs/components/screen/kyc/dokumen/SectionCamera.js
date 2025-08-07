import React from "react";
import { Camera } from "react-feather";

const SectionCamera = ({ isTaken, onClick, title, image }) => {
  return (
    <>
      {!isTaken ? (
        <>
          <button
            className="box-border h-[104px] border-[1.5px] border-[#000D3C] border-opacity-10 bg-[#EEF3FF] border-dashed rounded-[4px] w-full flex flex-row justify-center items-center gap-3 text-[#000D3C] text-opacity-80"
            onClick={onClick}
          >
            <i className="text-opacity-[65%] text-[#000D3C]">
              <Camera />
            </i>
            <p className="font-medium text-base">{title}</p>
          </button>
        </>
      ) : (
        <>
          <div className="box-border flex justify-center items-start px-3 py-6 gap-1 rounded-md border my-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="Taken photo" height={50} />
          </div>

          <button
            className="w-full border h-12 flex flex-row justify-center items-center gap-3 text-[#000D3C] text-opacity-80"
            onClick={onClick}
          >
            <i className="text-opacity-[65%] text-[#000D3C]">
              <Camera />
            </i>
            <p className="font-medium text-base">Ambil Ulang Foto</p>
          </button>
        </>
      )}
    </>
  );
};

export default SectionCamera;
