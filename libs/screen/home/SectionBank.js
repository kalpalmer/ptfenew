import { getBankPartners } from "libs/context/actions/home";
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

export function SectionBank() {
  const [logo, setLogo] = useState([]);
  const [loading, setLoading] = useState(true);

  // ini buat fetching
  useEffect(() => {
    const getBank = async () => {
      try {
        const result = await getBankPartners();
        setLogo(result.data.data);

        setLoading(false);
      } catch (error) {
        console.error("Error in getBank:", error);
      }
    };

    getBank();
  }, []);

  return (
    <section id="section-gethome">
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col lg:flex-row items-center lg:gap-8">
            <h1 className="text-left text-lg text-[#475569] whitespace-nowrap font-medium leading-8 mb-4 lg:mb-0">
              Bank Partners
            </h1>
            <Marquee pauseOnHover={true} direction="left" speed={40} gradient>
              <ul className="flex flex-row items-center py-3 gap-12">
                {logo?.map((logo, i) => (
                  <li key={i}>
                    <div
                      className="relative text-blacksy-1 flex items-center justify-center"
                      style={{ width: "150px" }}
                    >
                      <img
                        alt={logo.alt_image}
                        src={logo.url_image}
                        aria-label="logo-bank-partner"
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
