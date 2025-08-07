import { useRouter } from "next/navigation";
import React from "react";

const MainSection = () => {
  const router = useRouter();
  return (
    <section className="w-full px-4 md:px-0 md:pl-4 lg:pl-0 mt-6">
      <div className="bg-white bg-no-repeat bg-cover bg-center rounded">
        <div className="p-6 flex flex-col space-y-4">
          <p className="text-gray-800 font-medium">Pendanaan Aktif</p>
          <hr className="border border-gray-200 w-full" />
        </div>
        <div className="p-6 md:p-0 flex flex-col space-y-2 md:space-y-4 md:pb-20">
          <img
            loading="lazy"
            src="/illustration/empty_state.svg"
            className="w-[800px] mx-auto"
          />
          <p className="font-semibold text-black text-center text-xs md:text-base">
            Saat ini kamu belum pernah melakukan pendanaan
          </p>
          <button
            className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-max md:w-48 mx-auto"
            onClick={() => router.push("/investasi")}
          >
            Mulai Mendanai
          </button>
        </div>
      </div>
    </section>
  );
};

export default MainSection;
