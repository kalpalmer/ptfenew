import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";
import { getPartners } from "libs/context/actions/home";

export function SectionPartner() {
  const [partner, setPartner] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPartner = async () => {
      try {
        const result = await getPartners();
        setPartner(result.data.data);

        setLoading(false);
      } catch (error) {
        console.error("Error in getBank:", error);
      }
    };

    getPartner();
  }, []);

  return (
    <section id="section-gethome">
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col lg:flex-row items-center lg:gap-8">
            <h1 className="text-left text-lg text-[#475569] whitespace-nowrap font-medium leading-8 mb-4 lg:mb-0">
              Partners
            </h1>
            <Marquee pauseOnHover={true} direction="left" speed={40} gradient>
              <ul className="flex flex-row items-center py-3 gap-12">
                {partner?.map((p, i) => (
                  <li key={i}>
                    <div
                      className="relative text-blacksy-1 flex items-center justify-center"
                      style={{ width: "150px" }}
                    >
                      <img
                        alt={p.alt_image}
                        src={p.url_image}
                        aria-label="partner"
                        className="h-10 object-contain"
                        loading="lazy"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
