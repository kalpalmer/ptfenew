// import { NavLink } from "@/components/layouts/header/header";
import MenuDashboard from "libs/components/menu/MenuDashboard";
import { useRouter } from "next/navigation";

const LeftSectionPenerbit = () => {
  const router = useRouter();
  const { pathname } = router;

  const navigateToPenawaran = () => {
    router.push("/penawaran");
  };
  return (
    <section className="hidden lg:flex fixed bg-white shadow-lg h-full lg:h-screen w-[270px] overflow-y-auto mt-2 rounded">
      <div className="pl-4 mt-10 space-y-4">
        {/* PROFIL */}
        <div className="pl-4 flex items-center">
          <span className="bg-[#1E50AF] rounded-full w-10 py-2 text-white text-center font-semibold">
            AB
          </span>
          <div className="pl-4 flex flex-col">
            <p>Abiyyu Ihsan</p>
            <div className="items-center flex flex-row gap-1">
              <img alt="icon" src="/icon/icon_checklist.svg" className="w-4" />
              <p className="text-green-500 font-semibold text-sm">Verified</p>
            </div>
          </div>
        </div>
   
        <hr className="bg-[#E0E0E0] w-[240px] my-8" />
        <MenuDashboard
          active={pathname == "/dashboard-penerbit"}
          text="Dashboard Penerbit"
          href="/dashboard-penerbit"
        />
   
        <MenuDashboard
          active={pathname == "/dashboard-penerbit/penarikan"}
          text="Penarikan"
          href="/dashboard-penerbit/penarikan"
        />

        <MenuDashboard
          active={pathname == "/dashboard-penerbit/profil"}
          text="Profil"
          href="/dashboard-penerbit/profil"
        />

      </div>
    </section>
  );
};

export default LeftSectionPenerbit;
