import { CardMenu } from "@/libs/components/card/CardMenu";
import { menu } from "@/models";
import React, { useState } from "react";

export default function SectionMenu() {
  const [visibleItems, setVisibleItems] = useState(4); // Initially show 4 items

  const showMoreItems = () => {
    setVisibleItems(menu.length); // Show all items
  };

  const showLessItems = () => {
    setVisibleItems(4); // Reset to show 4 items
  };

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto md:-mt-[34px] mt-[12px] ">
        <div className="grid md:grid-cols-4 grid-cols-1 md:gap-8 gap-3 shadow-[#0000001F]">
          {menu?.slice(0, visibleItems).map((villa) => (
            <div key={villa.slug}>
              <CardMenu
                title={villa.title}
                total={villa.total}
                image={villa.image}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-8 mb-16">
          {visibleItems < menu.length ? (
            <button 
              onClick={showMoreItems}
            >
              <p className="text-[#828282] text-base font-normal leading-7">Show More</p>
              <img src="/icon/chevron-down.svg" className="mx-auto"/>
            </button>
          ) : (
            <button 
              onClick={showLessItems}
            >
              <p className="text-[#828282] text-base font-normal leading-7">Hide</p>
              <img src="/icon/chevron-down.svg" className="mx-auto rotate-180"/>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
