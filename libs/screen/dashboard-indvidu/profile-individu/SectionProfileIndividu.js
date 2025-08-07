import { Tab } from "@headlessui/react";
import SectionAlamat from "libs/screen/dashboard-indvidu/profile-individu/SectionAlamat";
import SectionBisnis from "libs/screen/dashboard-indvidu/profile-individu/SectionBisnis";
import SectionDataDiri from "libs/screen/dashboard-indvidu/profile-individu/SectionDataDiri";
import SectionDokumen from "libs/screen/dashboard-indvidu/profile-individu/SectionDokumen";


const SectionProfileIndividu = () => {
  const profile = {
    "Data Diri": <SectionDataDiri />,
    Alamat: <SectionAlamat />,
    Dokumen: <SectionDokumen />,
    Pekerjaan: <SectionBisnis />,
    Bank: <SectionDataDiri />,
  };
  return (
    <section>
      <div className="bg-white  shadow-400 md:mt-8 mt-14 border md:rounded-lg">
        <h1 className="text-[#4D4D4D] text-xl font-semibold py-4 md:pl-6 pl-4">
          Profil
        </h1>
        <Tab.Group>
          <Tab.List className="md:flex flex whitespace-nowrap  overflow-x-auto md:px-4 px-2 rounded">
            {Object.keys(profile).map((profiles) => (
              <Tab
                key={profiles}
                className={({ selected }) => (
                  "  ",
                  selected
                    ? "text-[#1E50AF] text-sm md:text-base font-semibold leading-5 underline underline-offset-8 p-2"
                    : "text-gray-400 text-sm md:text-base font-semibold leading-5 p-2"
                )}
              >
                {profiles}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels>
            <Tab.Panel className="space-y-3">
              <SectionDataDiri />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionAlamat />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionDokumen />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionBisnis />
            </Tab.Panel>
            <Tab.Panel className="space-y-3">
              <SectionDataDiri   />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </section>
  );
};

export default SectionProfileIndividu;
