import { carapenerbit, nilai } from "models";
import { useEffect, useRef } from "react";

const SectionCaraKerja = ({}) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          imageRef.current.style.backgroundImage =
            "url('/illustration/cara-kerja.svg')";
          observer.disconnect();
        }
      },
      { threshold: 0.9 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  return (
    <section className="bg-[#F2F8FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center">
          <h1 className="text-black font-bold leading-snug text-2xl md:text-3xl">
            Cara Mendaftar sebagai Penerbit
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {carapenerbit?.map((item, index) => (
            <div
              className="relative rounded-lg bg-white shadow-lg border p-6 flex flex-col"
              key={index}
            >
              <div className="absolute -top-6 -left-4 bg-[#1E50AF] w-12 h-12 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-2xl">
                  {item.step}
                </span>
              </div>
              <div className="flex items-start gap-4">
                <img src={item.image} className="pt-2 w-16 h-16 flex-shrink-0" />
                <div className="flex-grow">
                  <p className="text-black font-semibold text-xl">
                    {item.title}
                  </p>
                  <p className="text-[#4F4F4F] font-normal mt-2 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        ref={imageRef}
        className="mt-12 h-48 md:h-64 bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: "none" }} // Awalnya tanpa gambar
      />
    </section>
  );
};

export default SectionCaraKerja;