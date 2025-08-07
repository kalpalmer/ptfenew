import { useEffect, useRef } from "react";

export function SectionConsultanRevamp() {
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          imageRef.current.style.backgroundImage =
            "url('/illustration/ellipse.svg')";
          observer.disconnect();
        }
      },
      { threshold: 0.9 }
    );

    observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="w-full">
          <div className="relative">
            <div className="flex flex-wrap md:justify-center relative z-10">
              <div
                ref={imageRef}
                className={`bg-[#1E50AF] border bg-no-repeat bg-right-bottom rounded-md p-6 md:p-8 w-full`}
              >
                <h1 className="text-[#F2F2F2] md:text-2xl text-xl font-semibold leading-tight">
                  Tunggu apa lagi?
                </h1>
                <h1 className="text-[#F2F2F2] leading-8 font-medium md:text-xl text-base py-4">
                  Yuk dapatkan keuntungan dengan mendanai proyek bersama kami
                </h1>

                <p className="text-[#F2F8FD] inline-flex items-center md:text-lg text-base font-semibold leading-7 cursor-pointer hover:underline">
                  Mulai Investasi
                  <span className="pt-1 pl-2">
                    <img src="/icon/chevron-right.svg" />
                  </span>
                </p>
                <div className="flex items-end"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
