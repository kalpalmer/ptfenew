const SectionPicture = ({ src, alt }) => {
    return (
      <div className="pt-40 ">
        
        <img
          alt={alt}
          src={src}
          className="relative z-0 aspect-video  md:ml-44 lg:w-[500px] h-full lg:h-[380px] object-cover object-center rounded-lg -mt-12 lg:-mt-[52px]"
        />
      </div>
    );
  };
  
  export default SectionPicture;
  