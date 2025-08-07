import Router, { useRouter } from "next/router";
import React from "react";
import { NavMenu } from "libs/components/layouts/header/NavMenu";

export default function SideMenuPasarSekunder() {
  const router = useRouter();
  const { pathname } = router;
  return (
    <>
      <div className="hidden mx-auto lg:flex md:mt-8 mt-4 shadow-400 lg:flex-col h-[760px]  border-[1px] rounded-xl bg-white">
        <div className="px-3 pt-6">
          <hr className="border border-[#E0E0E0] my-8" />
        </div>
        <div className="px-3">
          <NavMenu
            active={pathname == "/dashboard-individu/pasar-sekunder/beli-unit"}
            text="Beli Unit"
            href="/dashboard-individu/pasar-sekunder/beli-unit"
            onClick={() =>
              router.push("/dashboard-individu/pasar-sekunder/beli-unit")
            }
          />
          <NavMenu
            active={pathname == "/dashboard-individu/pasar-sekunder/jual-unit"}
            text="Jual Unit"
            href="/dashboard-individu/pasar-sekunder/jual-unit"
            onClick={() =>
              router.push("/dashboard-individu/pasar-sekunder/jual-unit")
            }
          />
          <NavMenu
            active={pathname == "/dashboard-individu/pasar-sekunder/pesan-unit"}
            text="Pesan Unit"
            href="/dashboard-individu/pasar-sekunder/pesan-unit"
            onClick={() =>
              router.push("/dashboard-individu/pasar-sekunder/pesan-unit")
            }
          />
        </div>
      </div>
    </>
  );
}
