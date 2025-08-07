import MenuDashboard from "libs/components/menu/MenuDashboard";
import { useRouter } from "next/navigation";

const LeftSectionRevamp = () => {
  const router = useRouter();
  const { pathname } = router;


  const navigateToDashboard = () => {
    router.push("/dashboard/portfolio");
  };
  return (
    <section className="hidden lg:flex fixed bg-white shadow-lg h-full lg:h-screen w-[270px] overflow-y-auto mt-2 rounded">
      <div className="pl-4 mt-10 space-y-4">
        {/* PROFIL */}
        <hr className="bg-[#E0E0E0] w-[240px]" />

        <div className="pl-4 flex items-center cursor-pointer pt-10" onClick={navigateToDashboard}>
          <img src="/icon/BackIcon.svg" />
          <span className="text-[#4F4F4F] text-sm font-semibold leading-6 pl-2">Kembali ke Dashboard Utama</span>
        </div>

        <MenuDashboard
          active={pathname == "/dashboard/market-secondary/beli-unit"}
          text="Beli Unit"
          href="/dashboard/market-secondary/beli-unit"
        />
        <MenuDashboard
          active={pathname == "/dashboard/market-secondary/jual-unit"}
          text="Jual Unit"
          href="/dashboard/market-secondary/jual-unit"
        />
        <MenuDashboard
          active={pathname == "/dashboard/market-secondary/pesan-unit"}
          text="Pesan Unit"
          href="/dashboard/market-secondary/pesan-unit"
        />
      </div>
    </section>
  );
};

export default LeftSectionRevamp;
