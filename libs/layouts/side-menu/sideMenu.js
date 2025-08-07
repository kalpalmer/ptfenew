import Router, { useRouter } from "next/router";
import React from "react";
import { NavMenu } from "libs/components/layouts/header/NavMenu";

export default function SideMenu() {
  const router = useRouter();
  const { pathname } = router;
  return (
    <>
      <div className="hidden mx-auto lg:flex md:mt-8 mt-4 shadow-400 lg:flex-col h-[760px]  border-[1px] rounded-xl bg-white">
        <div className="px-3 pt-6">
          <div className=" flex items-center flex-row">
            <span className="py-2 text-white text-center font-semibold">
              <img alt="icon" src="/icon/Coin.svg" />
            </span>
            <div className="pl-4 flex flex-col">
              <div className="items-center flex flex-row gap-1">
                <p className="text-black font-normal text-base leading-6">
                  Abiyyu Ihsan
                </p>
              </div>
              <p className="text-[#27AE60] text-base leading-7 font-semibold">
                Verified
              </p>
            </div>
          </div>
          <button className="bg-[#1E50AF] rounded-md w-full mt-8 py-[6px]">
            <h1 className="text-white text-sm font-semibold leading-6">
              Mulai Mendanai
            </h1>
          </button>
          <hr className="border border-[#E0E0E0] my-8" />
          </div>
          <div className="px-3">
          <NavMenu
            active={pathname == "/dashboard-individu/portofolio"}
            text="Portofolio Saya"
            href="/dashboard-individu/portofolio"
            onClick={() => router.push("/dashboard-individu/portofolio")}
          />
          <NavMenu
            active={pathname == "/dashboard-individu/penarikan"}
            text="Penarikan"
            href="/dashboard-individu/penarikan"
            onClick={() => router.push("/dashboard-individu/penarikan")}
          />
          <NavMenu
            active={pathname == "/dashboard-individu/pasar-sekunder/beli-unit"}
            text="Pasar Sekunder"
            href="/dashboard-individu/pasar-sekunder/beli-unit"
            onClick={() => router.push("/dashboard-individu/pasar-sekunder/beli-unit")}
          />
          <NavMenu
            active={pathname == "/dashboard-individu/riwayat-pembelian"}
            text="Riwayat Pembelian"
            href="/dashboard-individu/riwayat-pembelian"
            onClick={() => router.push("/dashboard-individu/riwayat-pembelian")}
          />
          <NavMenu
            active={pathname == "/dashboard-individu/profile-individu"}
            text="Profil"
            href="/dashboard-individu/profile-individu"
            onClick={() => router.push("/dashboard-individu/profile-individu")}
          />
          </div>
      </div>
    </>
  );
}
