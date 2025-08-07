import { kebijakanPrivasi } from "models";
import React from "react";

// Recursive function to render nested list
const renderList = (list) => {
  return (
    <ol className="pl-4">
      {list.map((item, index) =>
        typeof item === "object" ? (
          <li key={index}>
            <p>{item.title}</p>
            {item.list && renderList(item.list)}{" "}
            {/* Recursively render sub-list if present */}
          </li>
        ) : (
          <li key={index} className="leading-8">
            {item}
          </li>
        )
      )}
    </ol>
  );
};

export default function KebijakanPrivasi() {
  return (
    <section>
      <div className="max-w-7xl mx-auto md:mt-[41px] md:mb-[138px]">
        <div className="overflow-y-auto max-h-[679px]">
          <ol className="pl-1">
            {kebijakanPrivasi.map((e, i) =>
              typeof e === "object" ? (
                <li key={i}>
                  <p>{e.title}</p>
                  {e.list && renderList(e.list)}{" "}
                </li>
              ) : (
                <li key={i} className="leading-8">
                  {e}
                </li>
              )
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
