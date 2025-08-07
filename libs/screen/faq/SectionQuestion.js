import React from "react";
import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/20/solid";
import { question } from "models";

const SectionQuestion = () => {
  return (
    <section className="bg-white">
      <div className="container flex flex-col max-w-7xl md:mt-16 my-4 md:mb-[245px] lg:mx-auto">
        <div className="grid w-full grid-cols-1 ">
          {question.map((data, i) => {
            return (
              <Disclosure
                key={i}
                className="mx-5 mt-3 space-y-4 border rounded-lg border-[#E2E8F0]"
              >
                {({ open }) => (
                  <div className={`${open && "border border-[#E2E8F0]"}`}>
                    <div>
                      <Disclosure.Button className="flex md:p-4 p-2 justify-between w-full items-center text-sm font-medium text-left rounded-lg text-[#243E83] focus:outline-none focus-visible:ring focus-visible:ring-redsy-1 focus-visible:ring-opacity-75">
                        <span className="md:text-lg text-sm text-[#4F4F4F] font-semibold leading-7">
                          {data.pertanyaan}
                        </span>
                        <ChevronUpIcon
                          className={`${
                            open ? "rotate-180 transform" : ""
                          } h-6 w-6 text-[#6B7B8F]`}
                        />
                      </Disclosure.Button>
                      <Disclosure.Panel className="pt-4 p-3 pb-2 text-sm text-[#0F172A] ">
                        {data.jawaban}
                      </Disclosure.Panel>
                    </div>
                  </div>
                )}
              </Disclosure>
            );
          })}
        </div>
        <p className="text-black text-base font-semibold leading-7 ml-5 mt-4">
            Biaya layanan dikenakan kepada pengguna dapat dilihat di halaman ini. <span className="text-[#1E50AF] text-base font-bold leading-7 cursor-pointer hover:underline">Biaya Layanan</span>
        </p>
      </div>
    </section>
  );
};

export default SectionQuestion;
