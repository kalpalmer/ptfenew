import BurgerMenu from "@/libs/components/menu/BurgerMenu";
import MenuDashboardNoIcon from "@/libs/components/menu/MenuDashboardNoIcon";
import MenuLogout from "@/libs/components/menu/MenuLogout";
import MenuPenarikanNoIcon from "@/libs/components/menu/MenuPenarikanNoIcon";
import MenuProfilVerified from "@/libs/components/menu/MenuProfilVerified";
import MenuSaldo from "@/libs/components/menu/MenuSaldo";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const NavbarPenerbitLp = () => {
  const [isOpened, setIsOpened] = useState(false);
  const router = useRouter();
  const menuRef = useRef(null);

  const toggleMenus = () => {
    setIsOpened(!isOpened);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpened(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  return (
    <section className="z-20 fixed flex flex-row w-full bg-white items-center shadow-lg justify-between py-3 lg:py-5">
      <div className="flex flex-row items-center ml-3 gap-2 lg:ml-0 lg:gap-0">
        <div className="block lg:hidden w-full h-full">
          <BurgerMenu />
        </div>
        <img
          src="/logo/logopropertree.png"
          loading="lazy"
          className="w-[160px] h-[26px] md:h-max lg:w-[200px] lg:ml-24 cursor-pointer"
          onClick={() => router.push("/dashboard-penerbit")}
        />
      </div>
      <div className="hidden lg:flex flex-row gap-6 whitespace-nowrap items-center mr-8 lg:mr-26">
        <button
          className="text-[#1E50AF] font-semibold border border-[#1E50AF] rounded-md py-2 px-4 md:text-lg leading-7  cursor-pointer"
          onClick={() => router.push("/login")}
        >
          Masuk
        </button>

        <button
          className="text-white font-semibold bg-[#1E50AF] rounded-md py-2 px-4 md:text-lg leading-7  cursor-pointer"
          onClick={() => router.push("/registrasi-penerbit")}
        >
          Daftar
        </button>
      </div>
      <span
        onClick={toggleMenus}
        className="bg-blue-400 cursor-pointer rounded-full w-9 py-1.5 text-white text-center font-semibold block lg:hidden ml-auto mr-4"
      >
        IF
      </span>
      {isOpened && (
        <div
          ref={menuRef}
          className="absolute top-3 right-3 lg:top-6 lg:right-14 mt-10 w-48 bg-white border rounded-lg shadow-lg"
        >
          <ul>
            <li className="border-b">
              <MenuProfilVerified
                initial="IF"
                fullname="Ilham Fawaz"
                status="Verified"
                href="/dashboard/profile"
              />
            </li>
            <li className="border-b">
              <MenuSaldo text="Profil" href="/dashboard/profile" />
            </li>
            <li className="border-b">
              <MenuPenarikanNoIcon
                text="Portofolio"
                href="/dashboard/portfolio"
              />
            </li>

            <li className="border-b">
              <MenuLogout text="Keluar" href="/login" />
            </li>
          </ul>
        </div>
      )}
    </section>
  );
};

export default NavbarPenerbitLp;
