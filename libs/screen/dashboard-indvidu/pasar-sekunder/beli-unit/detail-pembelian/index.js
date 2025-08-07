import LayoutHome from "libs/layouts/LayoutHome";
import SideMenuPasarSekunder from "libs/layouts/side-menu/sideMenuPasarSekunder";
import React, { useState } from "react";
import { TabPanel, Tabs } from "react-tabs";
import SectionDetailPembelian from "./SectionNameDetailPembelian";
import SectionSaldo from "./SectionSaldo";
import SectionDetailBeliSaham from "./SectionDetailBeliSaham";

export default function DetailPembelianPage() {
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <LayoutHome
      title="Propertree | Dashboard Individu"
      description="Profile akun gethome"
    >
      <div className="relative mx-auto mt-8 max-w-7xl mb-11 lg:px-5">
        {/* TAB PROFILE */}
        <div className="relative md:flex justify-center">
          <div className="md:w-[283px] md:mr-[22px]">
            <SideMenuPasarSekunder />
          </div>
          {/* TAB MENU */}
          <div>
            <Tabs
              // className="mt-4"
              selectedIndex={tabIndex}
              onSelect={(index) => setTabIndex(index)}
            >
              <TabPanel>
                <div className="md:w-[960px] h-full w-full">
                  <SectionDetailPembelian/>
                  <SectionSaldo/>
                  <SectionDetailBeliSaham/>
                </div>
              </TabPanel>
            </Tabs>
          </div>
        </div>
      </div>
    </LayoutHome>
  );
}
