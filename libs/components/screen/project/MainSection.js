import { useRouter } from "next/navigation";

const MainSection = () => {
  const router = useRouter();
  return (
    <section className="w-full px-4 md:px-0 md:pl-4 lg:pl-0 mt-6">
      <div className="bg-white bg-no-repeat bg-cover bg-center rounded">
        <div className="p-6 flex flex-col space-y-4">
          <div className="flex flex-row justify-between items-center">
            <p className="font-medium ">Proyek Saya</p>
            <button
              className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 rounded hover:bg-blue-600 w-max md:w-48"
              onClick={() => router.push("/investasi/project")}
            >
              Ajukan Proyek
            </button>
          </div>
          <hr className="border border-gray-200 w-full" />
        </div>
        <div className="p-6 md:p-0 flex flex-col space-y-2 md:space-y-4 md:pb-20">
          <img
            loading="lazy"
            src="/illustration/empty_state.svg"
            className="w-[800px] mx-auto"
          />
          <p className="font-semibold text-black text-center text-xs md:text-base">
            Saat ini kamu belum memiliki proyek aktif
          </p>
          <p className=" text-gray-500 text-center text-xs md:text-base">
            Ajukan proyek yang anda punya dengan menekan tombol ajukan proyek.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MainSection;
