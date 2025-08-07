import { useEffect, useState } from "react";
import profileBeliUnit from "/resources/market.json";

const SectionProfileBuyUnit = () => {
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    setPreviewData(profileBeliUnit?.detail_beli_saham);
  }, []);

  return (
    <section className="md:pl-8 px-4 py-6 lg:w-full">
      <div className="text-sm md:text-base text-gray-500">
        <p>
          <span className="text-black font-light text-base leading-7">
            {previewData?.profil}
          </span>
        </p>
      </div>
    </section>
  );
};

export default SectionProfileBuyUnit;
