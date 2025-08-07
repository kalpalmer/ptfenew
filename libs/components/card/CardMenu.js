export function CardMenu({ image, title, total }) {
  return (
    <div className="h-full w-full cursor-pointer rounded-lg bg-white border inline-block p-4">
      <div className="flex items-center">
        <img src={image} className="w-12 h-12 md:w-16 md:h-16 mr-4 flex-shrink-0" />
        <div className="flex-grow">
          <h1 className="text-[#4F4F4F] text-base font-semibold leading-tight">{title}</h1>
          <h1 className="text-[#1E50AF] md:text-xl text-lg font-semibold leading-tight mt-1">{total}</h1>
        </div>
      </div>
    </div>
  );
}

export function CardInvestasi({ image, title, total }) {
  return (
    <div className="cursor-pointer p-3">
      <img src={image} className="mx-auto" />
      <h1 className="text-center mt-4 text-[#1E50AF] md:text-xl text-lg leading-7 font-semibold ">{title}</h1>
      <h2 className="text-center text-[#3C4764] md:text-base text-sm font-normal leading-[22px] mt-3">{total}</h2>
    </div>
  );
}