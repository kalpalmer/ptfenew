"use client";

import { useState } from "react";
import Navbar from "../../Navbar";
import LeftSectionMarket from "../../LeftSectionMarket";
import SectionBannerBeli from "./SectionBannerBeli";
import SectionLisSaham from "./SectionLisSaham";


export default function MainDashboardMarket() {

    return (
        <section className="bg-[#F5F6F8] h-full">
            <title>Beli Unit | Propertree</title>
            <Navbar />
            <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
                <LeftSectionMarket />
                <div className="flex flex-col w-full grow lg:grow-0 lg:ml-[290px]">
                    <SectionBannerBeli/>
                    <SectionLisSaham/>
                </div>
            </div>
        </section>
    );
}
