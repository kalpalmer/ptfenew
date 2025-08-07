import IconUrutkan from "@/public/icon/IconUrutkan";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import LineChart from "../../../../../card/CardLineCharts";
import SectionMainDetailBeli from "./SectionMainDetailBeli";
import Modal from "@/libs/components/modals/ModalJual";
import ModalJualUnit from "@/libs/components/modals/ModalJualUnit";
import detailBeliUnit from "/pages/market.json";
import TradingViewChart from "../../../../../card/CardLineCharts";

const SectionDetailChart = () => {
  const [showAll, setShowAll] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [jsonData, setJsonData] = useState(null); 
  const [visibleDataPreview, setVisibleDataPriview] = useState([]);

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };
  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  useEffect(() => {
    setJsonData(detailBeliUnit);
    setVisibleDataPriview(detailBeliUnit?.beli_unit);
    setPreviewData(detailBeliUnit?.beli_unit[0]);
  }, []);

  return (
    <section className="flex flex-col-reverse mt-12  lg:w-10/12 md:flex-row lg:h-auto md:mt-12 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md rounded-lg">
        <div className="px-6 pt-8 pb-3 flex  justify-between ">
          <p className="text-[#4D4D4D] font-semibold md:text-xl text-sm  leading-8">
            {previewData?.company}
          </p>
          <p className="text-[#4D4D4D] pr-10 whitespace-nowrap font-normal text-sm leading-8">
            Harga Terakhir
          </p>
        </div>
        <div className="flex justify-between px-6 pb-6">
          <p className="text-[#828282] text-base leading-7 font-semibold ">
            {previewData?.saham}
          </p>
          <div className="relative flex justify-between">
            <p className="text-black text-base font-semibold leading-7">
              {previewData?.nominal}
            </p>
            <span className="inline-flex pl-1 items-center">
              <img className=" w-4 h-4 " src="/icon/DropUp.svg" />
              <span className="text-sm pl-1 font-normal text-[#27AE60] leading-6">
                {previewData?.value}
              </span>
            </span>
          </div>
        </div>
        <hr className="mx-6" />
        <div className="relative justify-end pr-6 flex py-6">
          <button
            onClick={handleButtonClick}
            className="border-[#1E50AF] border text-[#1E50AF] p-2 rounded-md md:text-lg text-babase font-medium leading-7 flex items-center"
          >
            <span className="pr-2">Line Chart</span>
            <IconUrutkan className="mr-2 h-5 w-5" />
          </button>

          {isOpen && (
            <div className="absolute justify-end mt-12 z-20 pr-2 p-2 w-64 bg-white border rounded-md shadow-lg">
              {/* Add your sorting options here */}
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Berakhir paling lama
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling cepat
              </p>
              <p className="p-2 text-sm hover:bg-[#F3F8FE] cursor-pointer rounded-md">
                Terkumpul paling lama
              </p>
            </div>
          )}
        </div>
        <div className="pb-6 w-full md:px-6 px-2 flex justify-center overflow-x-auto ">
          <TradingViewChart  />
        </div>

        <div className="bg-[#3562B7] rounded-lg mb-6 shadow-lg  mx-6">
          <div className="text-white p-4 pl-7 md:text-lg text-babase font-medium leading-7 flex items-center">
            <div className="relative ml-auto md:grid-cols-2 grid-cols-1 md:grid  gap-3 items-center">
              <button
                className="mr-2 rounded-lg lg:w-20 bg-white py-2 items-center"
                onClick={openModal}
              >
                <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center">
                  Jual Unit
                </p>
              </button>
              <a href="/dashboard/market-secondary/beli-unit/detail-beli-unit/pt-abadi-jaya">
                <button className=" rounded-lg lg:w-20 bg-white py-2 items-center">
                  <p className="text-[#1E50AF] text-sm font-semibold leading-6 text-center">
                    Beli Unit
                  </p>
                </button>
              </a>
            </div>
          </div>
        </div>
        <div>
          <SectionMainDetailBeli />
        </div>
        {isModalOpen && <ModalJualUnit  onClose={closeModal} />}
      </div>
    </section>
  );
};

export default SectionDetailChart;
