import CardPortfolio from "@/libs/components/card/CardPortfolio";
import CardRiwayatPenarikan from "@/libs/components/card/CardRiwayatPenarikan";
import { useRouter } from "next/navigation";
import { useState } from "react";

const data = [
  {
    href: "/dashboard/portfolio/pt-cakrawala-mega",
    porto: "PT Cakrawala Mega",
    jenis: "Utang",
    date: "20/2/2021",
    price: "1,250,000",
    income: "0",
    status: "Pendanaan Aktif",
  },
  {
    href: "/dashboard/portfolio/pt-abadi-jaya",
    porto: "PT Abadi Jaya",
    jenis: "Equity",
    date: "15/4/2020",
    price: "2,250,000",
    income: "90,000",
    status: "Pendanaan Selesai",
  },
  {
    href: "/dashboard/portfolio/pt-agrio",
    porto: "PT Agrio",
    jenis: "Utang",
    date: "20/2/2021",
    price: "3,250,000",
    income: "90,000",
    status: "Pendanaan Aktif",
  },

];

const SectionPendanaan = () => {
  const [showAll, setShowAll] = useState(false);

  const dataToShow = showAll ? data : data.slice(0, 3);

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };
  const router = useRouter();
  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 md:ml-8 rounded p-4 md:py-0 py-4">
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-lg">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-[#4F4F4F] font-semibold text-xl leading-8">
            Portofolio Saya
          </p>
          <hr className="border border-[#F2F2F2] w-full" />
          <div className="rounded-lg pt-2 pb-6 space-y-4">
            {data.map((item, index) => (
              <div key={index} className="mb-4">
                <CardPortfolio item={item} />
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPendanaan;
