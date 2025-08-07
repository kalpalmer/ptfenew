import LayoutHome from "libs/layouts/LayoutHome";
import SideMenu from "libs/layouts/side-menu/sideMenu";
import React, { useState } from "react";
import { TabPanel, Tabs } from "react-tabs";
import SectionDetailPembelian from "./SectionDetailPembelian";
import SectionMetodePembayaran from "./SectionMetodePembayaran";

export default function DetailPembelianPage() {
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <LayoutHome
      title="Propertree | Detail Pembelian"
      description="Halaman konfirmasi dan detail pembelian"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* TAB PROFILE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SectionDetailPembelian />
          <SectionMetodePembayaran />
        </div>
      </div>
    </LayoutHome>
  );
}