import { story } from "@/models";
import React from "react";
import Youtube from "../player";

export default function CardStory() {
  return (
    <div>
      {story.map((e, i) => (
        <div key={i}>
          <div className="md:grid md:grid-cols-2 md:justify-center gap-x-2 lg:gap-6 space-y-8 md:space-y-0 px-2">
            <div className="relative rounded-lg">
              <Youtube embedId={e.id} />
            </div>
            <div className="relative flex flex-wrap md:justify-center z-10 ">
              <div className="bg-white rounded-xl pl-10 pr-10 dark:bg-blacksy-1 dark:shadow-blacksy-2 w-full h-full pt-5 lg:pt-10">
                <h1 className="font-bold text-redsy-1 text-md md:text-2xl">
                  {e.nama}
                </h1>
                <p className="text-redsy-1 font-extrabold text-3xl md:text-5xl !leading-4 mt-4">
                  “
                </p>
                <p className="font-medium text-sm">{e.story}</p>
                <p className="text-redsy-1 font-extrabold text-3xl lg:text-5xl text-right">
                  ”
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
