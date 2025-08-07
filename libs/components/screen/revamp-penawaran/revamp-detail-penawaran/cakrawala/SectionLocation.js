// import { Buttons } from "@libs/components/buttons";
// import { TitleDetail } from "@libs/components/title";
import Link from "next/link";

export function SectionLocation({ latitude, longitude, address }) {
  const googleMapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;

  return (
    <section id="lokasi">
      <div className="relative max-w-7xl  px-3 mx-auto">
        <div className="flex  relative">
          <div className="w-full">
            <a href={googleMapsLink} target="_blank" rel="noopener noreferrer">
              <div className="flex items-center ">
                {/* <img src="/icons/maps-baru.svg" alt="icons" className="mr-2"/> */}
                <p className="font-normal md:text-base underline leading-6 text-[#1B4397] pt-2 pb-4">
                 Padang
                </p>
              </div>
            </a>
            {/* MAPS */}
            <div className="flex justify-center overflow-x-auto">
              <iframe
                className="rounded-lg w-full h-[500px]"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src={`https://maps.google.com/maps?q=${latitude}, ${longitude}&z=17&output=embed`}
              ></iframe>
              <div className="absolute w-max mx-auto bottom-16">
                <button
                  target="_blank"
                  className="font-card rounded-lg font-light"
                  color="primary"
                  title="Lihat Peta"
                  links={googleMapsLink}
                />
              </div>
            </div>
            {/* <hr className="my-6 mx-auto h-0.5 bg-graysy-3/20 rounded border-0" /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
