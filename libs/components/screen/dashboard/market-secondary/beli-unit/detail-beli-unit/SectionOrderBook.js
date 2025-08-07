import { useEffect, useState } from "react";
import orderBook from "/resources/market.json";

const SectionOrderBook = () => {
  const [visibleDataPreview, setVisibleDataPriview] = useState([]);
  const [visibleData, setVisibleData] = useState([]);
  const [jsonData, setJsonData] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    if (orderBook && orderBook.detail_beli_saham && orderBook.detail_beli_saham.order_buku) {

      const firstOrder = orderBook.detail_beli_saham.order_buku[0];
      setVisibleData(firstOrder);
      
      const secondOrder = orderBook.detail_beli_saham.order_buku[1];
      setPreviewData(secondOrder);

      const thirdOrder = orderBook.detail_beli_saham.order_buku[2];
      setOrderData(thirdOrder);
    }
  }, []);

  return (
    <section className="md:px-8 lg:w-full">
      <div className="rounded-lg pb-6">
        <div className="grid md:grid-cols-2 px-3 gap-5 grid-cols-1 pt-6">
          {/* Section 1 */}
          <div className="border text-center pt-2 grid grid-cols-2 rounded-md">
            <p className="text-black font-semibold text-base leading-7">B.Lot</p>
            <p className="text-black font-semibold text-base leading-7">Bid</p>
            <p className="text-[#828282] text-base font-normal leading-7">{visibleData?.blot}</p>
            <p className="text-[#EB5757] text-base font-normal leading-7">{visibleData?.bid}</p>
            {/* Penambahan data dari preview */}
            <p className="text-[#828282] text-base font-normal leading-7">{previewData?.blot}</p>
            <p className="text-black text-base font-normal leading-7">{previewData?.bid}</p>
            <p className="text-[#828282] text-base font-normal leading-7">{orderData?.blot}</p>
            <p className="text-[#219653] text-base font-normal leading-7">{orderData?.bid}</p>
          </div>
          {/* Section 2 */}
          <div className="border text-center pt-2  grid grid-cols-2 rounded-md">
            <p className="text-black font-semibold text-base leading-7">Ask</p>
            <p className="text-black font-semibold text-base leading-7">A.Lot</p>
            <p className="text-black text-base font-normal leading-7">{visibleData?.ask}</p>
            <p className="text-[#828282] text-base font-normal leading-7">{visibleData?.alot}</p>
            {/* Penambahan data dari preview */}
            <p className="text-black text-base font-normal leading-7">{previewData?.ask}</p>
            <p className="text-[#828282] text-base font-normal leading-7">{previewData?.alot}</p>
            <p className="text-black text-base font-normal leading-7">{orderData?.ask}</p>
            <p className="text-[#828282] text-base font-normal leading-7">{orderData?.alot}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionOrderBook;
