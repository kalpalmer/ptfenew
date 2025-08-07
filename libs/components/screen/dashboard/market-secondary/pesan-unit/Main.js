"use client";

import Navbar from "../../Navbar";
import LeftSectionMarket from "../../LeftSectionMarket";

import SectionLisPesan from "./SectionOrder";


export default function MainDashboardPesan() {

    return (
        <section className="bg-[#F5F6F8] h-full">
            <title>Pesan Unit | Propertree</title>
            <Navbar />
            <div className="flex flex-row gap-2 py-12 lg:py-[70px]">
                <LeftSectionMarket />
                <div className="flex flex-col h-screen w-full grow lg:grow-0 lg:ml-[290px]">
                 <SectionLisPesan/>
                </div>
            </div>
        </section>
    );
}
