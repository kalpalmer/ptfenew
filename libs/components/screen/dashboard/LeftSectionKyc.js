import MenuDashboard from "@/libs/components/menu/MenuDashboard";
import MenuPeluang from "@/libs/components/menu/MenuPeluang";
import MenuPenarikan from "@/libs/components/menu/MenuPenarikan";
import MenuPendanaan from "@/libs/components/menu/MenuPendanaan";
import MenuPoints from "@/libs/components/menu/MenuPoints";
import MenuProfil from "@/libs/components/menu/MenuProfil";
import MenuProyek from "@/libs/components/menu/MenuProyek";
import { useRouter } from "next/navigation";

const LeftSectionKyc = () => {
  const router = useRouter();
  const { pathname } = router;

  const navigateToPenawaran = () => {
    router.push("/penawaran");
  };
  return (
    <section className="hidden lg:flex  bg-blue-600 shadow-lg h-full lg:h-screen w-[358px] overflow-y-auto mt-2 rounded">
      <div className="mr-16  mt-10 space-y-4">
        {/* PROFIL */}
        <div className="pl-4 flex items-center">
          <span className="bg-[#1E50AF] rounded-full w-10 py-2 text-white text-center font-semibold">
            IF
          </span>
          <div className="pl-4 flex flex-col">
            <p>Ilham Fawaz</p>
            <div className="items-center flex flex-row gap-1">
              <img alt="icon" src="/icon/icon_checklist.svg" className="w-4" />
              <p className="text-green-500 font-semibold text-sm">Verified</p>
            </div>
          </div>
        </div>
        <div className="py-4">
          <button
          onClick={navigateToPenawaran}
            className="bg-[#1E50AF] shadow-[#4072D699]  text-white font-semibold py-2 px-4 rounded  w-[240px]"
          >
            <span className="leading-6 text-base font-medium">Mulai mendanai</span>
          </button>
        </div>
        <hr className="bg-[#E0E0E0] w-[240px]" />
        <MenuDashboard
          active={pathname == "/dashboard/portfolio"}
          text="Portofolio Saya"
          href="/dashboard/portfolio"
        />
        <MenuDashboard
          active={pathname == "/dashboard/withdraw"}
          text="Penarikan"
          href="/dashboard/withdraw"
        />
        <MenuDashboard
          active={pathname == "/dashboard/market-secondary/beli-unit"}
          text="Pasar Sekunder"
          href="/dashboard/market-secondary/beli-unit"
        />
        <MenuDashboard
          active={pathname == "/dashboard/purchase-history"}
          text="Riwayat Pembelian"
          href="/dashboard/purchase-history"
        />
        <MenuDashboard
          active={pathname == "/dashboard/profile"}
          text="Profil"
          href="/dashboard/profile"
        />

      </div>
    </section>
  );
};

export default LeftSectionKyc;
