import { useEffect, useState } from "react";
import detailBeliPenawaran from "/pages/marketSecondary.json";

const SectionPictureAbadi = () => {
  const [previewData, setPreviewData] = useState(null);
  
  useEffect(() => {
    setPreviewData(detailBeliPenawaran?.detail_jual_unit[0]);
  }, []);
    return (
      <div className="pt-40 ">
        
        <img
          alt={previewData?.alt}
          src={previewData?.image}
          className="relative z-0 aspect-video  md:ml-44 lg:w-[500px] h-full lg:h-[380px] object-cover object-center rounded-lg -mt-12 lg:-mt-[52px]"
        />
      </div>
    );
  };
  
  export default SectionPictureAbadi;
  