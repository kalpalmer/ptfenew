import { CardMenu } from "libs/components/card/CardMenu";
import { menu } from "models";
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
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-[34px]">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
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

        <div className="flex justify-center items-center mt-8 md:mb-16 mb-8">
          {visibleItems < menu.length ? (
            <button onClick={showMoreItems}>
              <p className="text-[#828282] text-base font-normal leading-7">
                Show More
              </p>
              <img src="/icon/chevron-down.svg" className="mx-auto" />
            </button>
          ) : (
            <button onClick={showLessItems}>
              <p className="text-[#828282] text-base font-normal leading-7">
                Hide
              </p>
              <img
                src="/icon/chevron-down.svg"
                className="mx-auto rotate-180"
              />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
