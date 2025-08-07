import { getEkosistem } from "libs/context/actions/home";
import Image from "next/image";
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

export function SectionEcosystemRevamp() {
  const [ecosystems, setEcosystems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getEcosystems = async () => {
      try {
        const result = await getEkosistem();
        setEcosystems(result.data.data);

        setLoading(false);
      } catch (error) {
        console.error("Error in getData:", error);
      }
    };

    getEcosystems();
  }, []);

  return (
    <section id="section-gethome">
      <div className="bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="text-center">
            <h1 className="md:text-lg text-base text-[#525D6A] leading-8 font-medium">
              Member of Propertree Group Ecosystem
            </h1>
          </div>

          <div className="mt-6">
            <Marquee pauseOnHover={true} direction="left" speed={40} gradient>
              <ul className="flex flex-row items-center py-3 gap-16">
                {ecosystems?.map((ecosystem, i) => (
                  <li key={i}>
                    <div
                      className="relative text-blacksy-1 flex items-center justify-center"
                      style={{ width: "160px" }}
                    >
                      <img
                        alt={ecosystem.alt_image}
                        src={ecosystem.url_image}
                        aria-label="logo ekosistem"
                        className="h-12 object-contain"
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
