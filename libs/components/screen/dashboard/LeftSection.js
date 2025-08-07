import MenuDashboard from "libs/components/menu/MenuDashboard";
import MenuPeluang from "libs/components/menu/MenuPeluang";
import MenuPenarikan from "libs/components/menu/MenuPenarikan";
import MenuPendanaan from "libs/components/menu/MenuPendanaan";
import MenuPoints from "libs/components/menu/MenuPoints";
import MenuProfil from "libs/components/menu/MenuProfil";
import MenuProyek from "libs/components/menu/MenuProyek";
import { useRouter } from "next/navigation";

const LeftSection = () => {
  const router = useRouter();
  const { pathname } = router;

  return (
    <section className="hidden lg:flex fixed bg-white shadow-lg h-full lg:h-screen w-[270px] overflow-y-auto mt-2 rounded">
      <div className="pl-4 mt-10 space-y-4">
        {/* PROFIL */}
        <div className="pl-4 flex items-center">
          <span className="px-5 py-4 bg-blue-400 text-white font-semibold">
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

        <MenuDashboard
          active={pathname == "/dashboard"}
          text="Ringkasan"
          href="/dashboard"
        />

        {/* MENU */}
        <div className="pt-4">
          <h3 className="text-black font-semibold">AKTIFITAS</h3>
          <MenuPenarikan
            active={pathname == "/dashboard/penarikan"}
            text="Penarikan"
            href="/dashboard/penarikan"
          />
          <MenuPeluang
            active={pathname == "/investasi"}
            text="Peluang Pendanaan"
            href="/investasi"
          />
          <MenuPendanaan
            active={pathname == "/dashboard/pendanaan"}
            text="Pendanaan Saya"
            href="/dashboard/pendanaan"
          />
          <MenuProyek
            active={pathname == "/dashboard/project"}
            text="Proyek Saya"
            href="/dashboard/project"
          />
        </div>

        {/* MENU */}
        <div className="pt-4">
          <h3 className="text-black font-semibold">PROFIL SAYA</h3>
          <MenuPoints
            active={pathname == "/points"}
            text="Points & Referal"
            href="/points"
          />
          <MenuProfil
            active={pathname == "/dashboard/profile"}
            text="Profil"
            href="/dashboard/profile"
          />
        </div>
      </div>
    </section>
  );
};

export default LeftSection;