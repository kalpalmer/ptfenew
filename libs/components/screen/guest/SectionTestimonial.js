
import { testimonial } from "@/models";
import Slider from "react-slick";

const PrevArrow = ({ onClick }) => (
  <img
    onClick={onClick}
    src="/icon/left-arrow.svg"
    alt="prev-arrow"
    loading="lazy"
    aria-label="prev arrow"
    className="hidden md:flex -translate-y-6 translate-x-6 slick-arrow slick-prev"
    style={{ width: "50px", height: "50px" }}
    aria-hidden="true"
  />
);

const NextArrow = ({ onClick }) => (
  <img
    onClick={onClick}
    src="/icon/right-arrow.svg"
    alt="next-arrow"
    loading="lazy"
    aria-label="next-arrow"
    className="hidden md:flex -translate-y-6 -translate-x-6 slick-arrow slick-next"
    style={{ width: "50px", height: "50px" }}
    aria-hidden="true"
  />
);

export function SectionTestimonial() {


  const settings = {
    dotsClass: "dotGetArt",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };


  return (
    <section>
      <div className="carousel-hero max-w-7xl mx-auto lg:pt-20 md:pt-10 pt-4 pr-5 pl-5">
       
          <Slider {...settings}>
            {testimonial?.map((e, i) => (
              <div key={i} className="md:px-5 md:py-5 -mb-2">
               <a target="_blank"  rel="noopener noreferrer">
                  <div className="relative">
                    <div className="h-60 md:h-full w-full object-cover !hidden md:!block">
                      <img
                        src={e.image}
                        alt={e.category}
                        aria-label={e.ariaLabel}
                        // width={e.imageWidth || 1280}  
                        // height={e.imageHeight || 720} 
                        className="rounded-xl"
                      />
                    </div>
                    <div className="pr-0.5 pl-0.5 md:!hidden object-cover">
                      <img
                        src={e.url_image}
                        alt={e.category}
                        aria-label={e.ariaLabel}
                        // width={e.imageWidth || 1280}  
                        // height={e.imageHeight || 720} 
                        className="rounded-xl"
                      />
                    </div>
                  </div>
             </a>
              </div>
            ))}
          </Slider>
  
      </div>
    </section>
  );
}
