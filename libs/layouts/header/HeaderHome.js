import { Buttons } from "libs/components/buttons";
import { NavLink } from "libs/components/layouts/header/NavLink";
import BurgerHome from "libs/components/menu/BurgerHome";
import useAuth from "libs/stores/useAuth";
import { useAuthMode } from "libs/stores/useAuthMode";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function HeaderHome({ isForApps }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const { pathname } = router;
  const { isLogin } = useAuth((state) => state);
  const { authModal, setAuthModal, loginMode } = useAuthMode((state) => state);

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 10 ? setScrolled(true) : setScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`transition-all ${isForApps ? "opacity-0 invisible" : ""}`}
    >
      {/* Navbar web */}
      <div
        className={`bg-[#FFFFFF] p-3 shadow-lg mt-0 md:p-3 lg:mt-0 fixed w-full z-[60] transition duration-500
      ${
        scrolled
          ? "shadow-lg shadow-blacksy-2/10 dark:bg-blacksy-1"
          : "dark:bg-blacksy-2"
      }
      `}
      >
        <div className="flex items-center gap-1 mx-auto max-w-screen-2xl">
          <div className="-ml-2 md:-ml-4">
            <BurgerHome onClick={() => setMenu(!menu)} open={menu} />
          </div>
          <div className="-ml-5 lg:ml-4 mr-auto lg:w-auto lg:mr-auto">
            <Link href="/">
              <img
                src="/logo/logopropertree.png"
                alt="logo-propertree-club"
                aria-label="logo propertree club"
                className="h-8 lg:h-10"
                loading="lazy"
              />
            </Link>
          </div>
          <div className="flex gap-3 items-center ml-auto !justify-start">
            <ul className="items-center hidden space-x-1 font-card lg:flex ">
              <NavLink
                text={"Penawaran"}
                href="/penawaran"
                active={pathname == "/penawaran"}
              />
              <NavLink
                text={"Cara Kerja"}
                href="/cara-kerja"
                active={pathname == "/cara-kerja"}
              />
              <NavLink
                text={"Daftar sebagai Penerbit"}
                href="/daftar-penerbit"
                active={pathname == "/daftar-penerbit"}
              />
            </ul>
          </div>
          <div className="ml-0 lg:w-auto">
            {isLogin ? (
              <Profile />
            ) : (
              <a href="/login">
                <Buttons
                  color="propertree"
                  title={"Masuk"}
                  onClick={() => loginMode(true)}
                  className="mx-4 text-sm md:text-base "
                />
              </a>
            )}
          </div>
          <div className="ml-0 lg:w-auto">
            {isLogin ? (
              <Profile />
            ) : (
              <Link href="/register">
              <Buttons
                color="daftar"
                title={"Daftar"}
                onClick={() => loginMode(true)}
                className="text-sm md:text-base h-max"
              />
              </Link>
            )}
          </div>
        </div>
        <div
          className={`fixed lg:hidden transform transition duration-500 ease-in-out z-50 pt-10 right-0 bg-white w-full h-screen overflow-y-auto
        ${menu ? "translate-x-0" : "-translate-x-full"}`}
        >
          <ul className="flex flex-col h-full">
            <NavLink
              text={"Penawaran"}
              href="/penawaran"
              active={pathname == "/penawaran"}
            />
            <NavLink
              Link
              text={"Cara Kerja"}
              href="/cara-kerja"
              active={pathname == "/cara-kerja"}
            />
            <NavLink
              text={"Daftar sebagai Penerbit"}
              href="/daftar-penerbit"
              active={pathname == "/daftar-penerbit"}
            />
          </ul>
        </div>
      </div>
    </header>
  );
}
