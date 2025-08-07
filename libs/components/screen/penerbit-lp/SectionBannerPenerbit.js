import { useRouter } from "next/navigation";

export function SectionBannerPenerbit() {
  const router = useRouter();

  return (
    <section className="bg-[#F2F8FD] md:mx-12  sm:mt-22 lg:mt-28 rounded-2xl">
      <div className="max-w-7xl mx-auto  md:pt-10  pt-20 pr-5 pl-5">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-24">
          <div>
            <p className="text-[#1E50AF] md:text-[42px] text-xl md:leading-[64px] font-extrabold">
              Kembangkan bisnis Anda bersama Propertree.id
            </p>
            <p className="text-[#4F4F4F] md:text-xl text-base font-normal leading-10 md:pt-8 pt-4">
              Danai bisnis Anda dengan nilai pendanaan mulai dari Rp 1 Miliar
              sampai Rp 10 Miliar.{" "}
            </p>
            <button
              className="bg-[#1E50AF] rounded-lg py-3 px-4 mt-8 text-white text-lg font-semibold leading-7"
              onClick={() => router.push("/registrasi-penerbit")}
            >
              Daftar Sekarang
            </button>
          </div>
          <div className="md:flex hidden">
            <img src="/illustration/banner-penerbit.svg" />
          </div>
        </div>
      </div>
    </section>
  );
}
