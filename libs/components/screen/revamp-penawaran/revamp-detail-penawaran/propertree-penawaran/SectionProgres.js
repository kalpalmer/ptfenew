import React from "react"

export default function SectionProgresProyek() {
  return (
    <>
    <div className="overflow-y-auto max-h-screen">
      <ul
        aria-label="Alternative changelog feed"
        role="feed"
        className="relative flex flex-col gap-12 py-12 pl-6 before:absolute before:top-0 before:left-6 before:h-full before:-translate-x-1/2 before:border before:border-dashed before:border-slate-200 after:absolute after:top-6 after:left-6 after:bottom-6 after:-translate-x-1/2 after:border after:border-slate-200 lg:pl-0 lg:before:left-[8.5rem] lg:after:left-[8.5rem]"
      >
        <li
          role="article"
          className="relative pl-6 before:absolute before:left-0 before:top-2 before:z-10 before:h-2 before:w-2 before:-translate-x-1/2 before:rounded-full before:bg-[#1E50AF] before:ring-2 before:ring-white lg:flex lg:gap-12 lg:pl-0 lg:before:left-[8.5rem]"
        >
          <h4 className="hidden text-sm font-normal leading-6 text-[#BDBDBD] lg:block lg:w-28 lg:text-right">
            7 Maret 2021
          </h4>
          <div className="flex flex-col flex-1 gap-4">
           
              <h3 className="font-normal text-slate-500 lg:hidden">
                {" "}
                7 Maret 2021 
              </h3>
              <div className="shadow-lg rounded-2xl border p-4 mr-6">
                <h1 className="text-[#4F4F4F] text-base font-semibold leading-7 pt-4">Timeline Title</h1>
              <p className=" text-[#828282] font-normal text-sm leading-6 pb-4">
              This provides a very significant performance boost on pages with a
              huge number of DOM nodes, but there's a chance it could be a
              breaking change in very rare edge cases we haven't thought of.
              Update several dependencies, including postcss-js.
            </p>
            </div>
          </div>
        </li>
     

        <li
          role="article"
          className="relative pl-6 before:absolute before:left-0 before:top-2 before:z-10 before:h-2 before:w-2 before:-translate-x-1/2 before:rounded-full before:bg-[#1E50AF] before:ring-2 before:ring-white lg:flex lg:gap-12 lg:pl-0 lg:before:left-[8.5rem]"
        >
         <h4 className="hidden text-sm font-normal leading-6 text-[#BDBDBD] lg:block lg:w-28 lg:text-right">
           4 Maret 2024
          </h4>
          <div className="flex flex-col flex-1 gap-4">
          
              <h4 className="font-normal text-slate-500 lg:hidden">
                {" "}
                4 Maret 2024
              </h4>{" "}
        
              <div className="shadow-lg rounded-2xl border p-4 mr-6">
                <h1 className="text-[#4F4F4F] text-base font-semibold leading-7 pt-4">Timeline Title</h1>
              <p className=" text-[#828282] font-normal text-sm leading-6 pb-4">
              This provides a very significant performance boost on pages with a
              huge number of DOM nodes, but there's a chance it could be a
              breaking change in very rare edge cases we haven't thought of.
              Update several dependencies, including postcss-js.
            </p>
            </div>
          </div>
        </li>
        <li
          role="article"
          className="relative pl-6 before:absolute before:left-0 before:top-2 before:z-10 before:h-2 before:w-2 before:-translate-x-1/2 before:rounded-full before:bg-[#1E50AF] before:ring-2 before:ring-white lg:flex lg:gap-12 lg:pl-0 lg:before:left-[8.5rem]"
        >
       <h4 className="hidden text-sm font-normal leading-6 text-[#BDBDBD] lg:block lg:w-28 lg:text-right">
           28 November 2023
          </h4>
          <div className="flex flex-col flex-1 gap-4">
          
              <h4 className="font-normal text-slate-500 lg:hidden">
                {" "}
                28 November 2023
              </h4>
              <div className="shadow-lg rounded-2xl border p-4 mr-6">
                <h1 className="text-[#4F4F4F] text-base font-semibold leading-7 pt-4">Timeline Title</h1>
              <p className=" text-[#828282] font-normal text-sm leading-6 pb-4">
              This provides a very significant performance boost on pages with a
              huge number of DOM nodes, but there's a chance it could be a
              breaking change in very rare edge cases we haven't thought of.
              Update several dependencies, including postcss-js.
            </p>
            </div>
          </div>
        </li>
      </ul>
      </div>
    </>
  )
}