import BurgerMenu from "libs/components/menu/BurgerMenu";
import MenuLogout from "libs/components/menu/MenuLogout";
import MenuPenarikanNoIcon from "libs/components/menu/MenuPenarikanNoIcon";
import MenuProfilVerified from "libs/components/menu/MenuProfilVerified";
import MenuSaldo from "libs/components/menu/MenuSaldo";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const Navbar = () => {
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
          onClick={() => router.push("/dashboard/portfolio")}
        />
      </div>
      <div className="hidden lg:flex flex-row gap-4 whitespace-nowrap items-center mr-8 lg:mr-24">
        <h2
          className="text-[#414548] font-semibold md:text-base leading-7  cursor-pointer"
          onClick={() => router.push("/penawaran")}
        >
          Penawaran
        </h2>
        <h2
         className="text-[#414548] font-semibold md:text-base leading-7  cursor-pointer"
          onClick={() => router.push("/cara-kerja")}
        >
          Cara Kerja
        </h2>
        <img alt="icon" src="/icon/icon_notification.svg" />
        <div
          className="flex flex-row items-center gap-2 cursor-pointer"
          onClick={toggleMenus}
        >
          <span className="bg-[#1E50AF] rounded-full w-10 py-2 text-white text-center font-semibold">
            IF
          </span>
          <h2 className="text-gray-500 font-semibold">Ilham Fawaz</h2>
        </div>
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
              <MenuSaldo text="Profil" 
                href="/dashboard/profile"
              />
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

export default Navbar;
