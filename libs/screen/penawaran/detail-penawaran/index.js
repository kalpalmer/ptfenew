import LayoutHome from "libs/layouts/LayoutHome";
import React from "react";
import SectionDisplay from "./SectionDisplay";
import SectionDescription from "./SectionDescription";
import SectionDetailPenawaran from "./SectionDetailPenawaran";
import SectionInformation from "./SectionInformation";

export default function DetailPenawaranPage() {
  return (
    <LayoutHome>
      <section className="pt-0 bg-graysy-4 lg:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">
          <div className="relative flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-2/3">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-3">
                  <SectionDisplay />
                </div>
                <div className="md:col-span-2">
                  <SectionDescription />
                </div>
              </div>
              <SectionDetailPenawaran />
            </div>
            <div className="w-full lg:w-1/3 lg:sticky top-32 h-full">
              <SectionInformation />
            </div>
          </div>
        </div>
      </section>
    </LayoutHome>
  );
}