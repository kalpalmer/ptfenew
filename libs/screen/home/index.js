import { useEffect, useState } from "react";
import SectionMenu from "./SectionMenu";
import SectionKeuntungan from "./SectionKeuntungan";
import SectionListPenawaran from "./SectionListPenawaran";
import { SectionBank } from "./SectionBank";
import { SectionPartner } from "./SecionPartner";
import { SectionEcosystemRevamp } from "./SectionEcosystem";
import SectionCustomerService from "./SectionCustomerService";
import SectionBanner from "libs/components/screen/guest/SectionBanner";
import LayoutHome from "libs/layouts/LayoutHome";
import { SectionConsultanRevamp } from "libs/components/screen/guest/SectionConsult";

export function Home() {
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
      title="Properptree Club"
      description="Propertree Club adalah program eksklusif untuk anggota terpilih yang menawarkan berbagai manfaat istimewa dalam investasi properti. Bergabung dengan Propertree Club memberikan Anda akses prioritas ke peluang investasi terbaik, pengembalian investasi yang lebih tinggi, harga properti yang lebih kompetitif, serta keuntungan lainnya. Manfaatkan kesempatan ini untuk memaksimalkan potensi investasi Anda dan meraih kesuksesan yang berkelanjutan."
    >
      <SectionBanner />
      <SectionMenu />
      <SectionKeuntungan />
      <SectionListPenawaran />
      <SectionConsultanRevamp />
      <SectionBank/>
      <SectionPartner/>
      <SectionEcosystemRevamp/>
      <SectionCustomerService/>
    </LayoutHome>
  );
}
