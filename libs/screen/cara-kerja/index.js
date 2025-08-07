import { useEffect, useState } from "react";
import SectionBagaimana from "./SectionBagaimana";
import SectionLangkah from "./SectionLangkah";
import SectionGambar from "./SectionGambar";
import LayoutHome from "libs/layouts/LayoutHome";
import SectionCaraKerja from "./SectionCara";

export function CaraKerja() {
  const [showSurvey, setSurvey] = useState(false);
  const [popUp, setPopUp] = useState("");

  const visitPage = () => {
    let visited = sessionStorage["visit"];
    if (visited) {
      setSurvey(false);
    } else {
      sessionStorage["visit"] = true;
      setSurvey(true);
    }
  };

  useEffect(() => {
    visitPage();
  }, []);

  return (
    <LayoutHome
      title="Propertree Club"
      description="Propertree Club adalah program eksklusif untuk anggota terpilih yang menawarkan berbagai manfaat istimewa dalam investasi properti. Bergabung dengan Propertree Club memberikan Anda akses prioritas ke peluang investasi terbaik, pengembalian investasi yang lebih tinggi, harga properti yang lebih kompetitif, serta keuntungan lainnya. Manfaatkan kesempatan ini untuk memaksimalkan potensi investasi Anda dan meraih kesuksesan yang berkelanjutan."
    >
      <SectionBagaimana />
      <SectionGambar />
      <SectionLangkah />
      <SectionCaraKerja />
    </LayoutHome>
  );
}
