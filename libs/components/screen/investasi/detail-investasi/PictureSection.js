const PictureSection = ({ src, alt }) => {
  return (
    <div className="">
      <div className="relative z-10 flex justify-between m-3">
        <span className="bg-[#4072D6] text-white px-2 py-1 rounded font-semibold text-xs md:text-sm">
          PL
        </span>
        <span className="bg-[#4072D6] text-white px-2 py-1 rounded font-semibold text-xs md:text-sm">
          FULL FUNDED
        </span>
      </div>
      <img
        alt={alt}
        src={src}
        className="relative z-0 aspect-video lg:w-[450px] h-full lg:h-[380px] object-cover object-center rounded-2xl -mt-12 lg:-mt-[52px]"
      />
    </div>
  );
};

export default PictureSection;
