import Link from "next/link";
import BackToTop from "./BackToTop";

/* eslint-disable react/no-array-index-key */
const linkTerkait = [
  {
    title: "Tentang Kami",
    href: "/tentang-kami",
  },
  {
    title: "Blog",
    href: "https://propertree.id/blog/",
    target: "_blank",
  },
  {
    title: "Kebijakan Privasi",
    href: "https://propertree.id/terms-and-privacy",
  },
  {
    title: "Ketentuan Pengguna",
    href: "https://propertree.id/terms-and-privacy",
  },
];
const disclaimer = [
  {
    title: "DISCLAIMER",
    body: "Pemerintah yaitu dalam hal ini Otoritas Jasa Keuangan, tidak bertanggung jawab atas setiap pelanggaran atau ketidak patuhan oleh Pengguna, baik Pemodal maupun Penerbit (baik karena kesengajaan atau kelalaian Pengguna) terhadap ketentuan peraturan Perundang-undangan maupun kesepakatan atau perikatan antara Penyelenggara dengan Pemodal dan/atau Penerbit.",
  },
  {
    title: "RESIKO INVESTASI",
    body: "Dalam setiap kegiatan investasi terdapat risiko turunnya nilai investasi maupun hasil investasi yang tidak sebesar dengan kenaikan harga barang dan jasa (inflasi). Hal ini merupakan risiko yang ada di seluruh instrument investasi, dimana investasi dengan profil laba yang tinggi biasanya memiliki tingkat risiko yang tinggi juga. Penerbit harus mempertimbangkan tingkat bunga pinjaman dan biaya lainnya sesuai dengan kemampuan dalam melunasi pinjaman. Untuk meminimalisir risiko tersebut, diharapkan pemodal melakukan diversifikasi portofolio serta mempelajari profil investasi secara mendalam sebelum melakukan investasi. Propertree.id juga melakukan mitigasi risiko untuk pemodal yang belum memiliki pengalaman dalam dunia investasi dengan membatasi nominal investasi sesuai dengan ketentuan yang ditetapkan OJK.",
  },
  {
    title: "RESIKO USAHA",
    body: "Risiko utama dalam investasi adalah terdapat kemungkinan terjadinya kegagalan usaha sehingga tidak menghasilkan laba yang diharapkan. Untuk memitigasi hal tersebut, Propertree.id selalu melakukan analisis potensi dan kelayakan usaha setiap penerbit secara ketat. Diharapkan pemodal juga melakukan diverifikasi portofolio investasi untuk mitgasi resiko lebih lanjut.",
  },
  {
    title: "RESIKO KEGAGALAN SISTEM ELEKTRONIK",
    body: "Mitigasi yang dilakukan oleh propertree.id adalah dengan melakukan pemeliharaan sistem dan data secara berkala untuk meminimalisir resiko tersebut. Setiap kecurangan tercatat secara digital di dunia maya dan dapat diketahui masyarakat luas di media sosial.",
  },
  {
    title: "RESIKO KREDIT ATAU GAGAL BAYAR",
    body: "Dalam hal Risiko kredit atau gagal bayar ditanggung sepenuhnya oleh Pemodal. Tidak ada lembaga atau otoritas negara yang bertanggung jawab atas risiko gagal bayar ini. Penyelenggara dengan persetujuan dari masing-masing Pengguna (Pemberi Pinjaman dan/atau Penerima Pinjaman) mengakses, memperoleh, menyimpan, mengelola, dan/atau menggunakan data pribadi Pengguna (Pemanfaatan Data) pada atau di dalam benda, perangkat elektronik (termasuk smartphone atau telepon seluler), perangkat keras (hardware) maupun lunak (software), dokumen elektronik, aplikasi atau sistem elektronik milik Pengguna atau yang dikuasai Pengguna, dengan memberitahukan tujuan, batasan, dan mekanisme Pemanfaatan Data tersebut kepada Pengguna yang bersangkutan sebelum memperoleh persetujuan yang dimaksud.",
  },
];

const socialMedia = [
  {
    href: "https://www.linkedin.com/company/propertree-id/mycompany/",
    icon: "/icon/linkedin.svg",
  },
  {
    href: "https://web.facebook.com/propertree.id",
    icon: "/icon/Facebook.svg",
  },
  {
    href: "https://www.instagram.com/propertreeid/?hl=id",
    icon: "/icon/Instagram.svg",
  },
  {
    href: "https://www.tiktok.com/@propertreeid",
    icon: "/icon/tiktok.svg",
  },
  {
    href: "https://www.youtube.com/@PropertreeEntertainment",
    icon: "/icon/Youtube.svg",
  },
];
const support = [
  {
    logo: "/illustration/kominfo.svg",
  },
  {
    logo: "/illustration/fintech.svg",
  },
  {
    logo: "/illustration/aludi.svg",
  },
  {
    logo: "/illustration/digicert.svg",
  },
];

const Footer = () => {
  return (
    <footer>
      <BackToTop />
      <div className=" bg-[#E1EAF1]">
        <div className="max-w-7xl mx-auto pt-4 px-4 sm:px-6 lg:px-8">
          <p className="text-[#333333] font-normal text-sm leading-6">
            Didukung oleh :
          </p>
          <div className="space-y-10">
            <div className=" space-y-10 md:space-y-0 ">
              <div className="pt-3 pb-4 flex items-center overflow-x-auto scrollbar-hide gap-8">
                {support.map((e, index) => (
                  <img
                    key={index}
                    src={e.logo}
                    className="h-10 md:h-auto"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm  bg-[#1E50AF] text-white">
        <div className="max-w-7xl lg:mx-auto px-8 py-10">
          <div className="space-y-10">
            <div className="max-w-sm space-y-5">
              <img src="/icon/FooterIcon.svg" alt="img" className="h-8" />
            </div>
            <hr />
            <div className="grid md:grid-cols-3 space-y-10 md:space-y-0 md:space-x-10">
              <div className="space-y-3">
                <p className="pb-3 text-white font-normal text-xl leading-10">
                  Link Terkait
                </p>

                {linkTerkait.map((e, index) => (
                  <a
                    key={index}
                    target={e?.target}
                    href={e.href}
                    className="block leading-7 text-base font-normal"
                  >
                    {e.title}
                  </a>
                ))}
              </div>
              <div className="space-y-3">
                <p className="pb-3 text-white font-normal text-xl leading-10">
                  Office
                </p>

                <div className="flex items-start space-x-3">
                  <img src="/icon/Map.svg" alt="Map" />
                  <a
                    target="_blank"
                    href="https://www.google.com/maps/place/propertree.id/@-6.3850369,106.839757,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69ebf499b15947:0x856790152b641923!8m2!3d-6.3850369!4d106.839757!16s%2Fg%2F11hbt4kr3b?entry=ttu"
                    className="font-normal text-base leading-7"
                    rel="noreferrer"
                  >
                    Ruko Permata Green Sentosa R-03 Jl. K.H.M. Yusuf Raya,
                    Sukmajaya. Depok, 16411
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <p className="pb-3 text-white font-normal text-xl leading-10">
                  Follow Us at
                </p>
                <div className="space-x-3 flex items-center">
                  {socialMedia.map((e, index) => (
                    <a
                      key={index}
                      target="_blank"
                      href={e.href}
                      rel="noreferrer"
                    >
                      <img src={e.icon} alt="img" className="w-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" bg-[#E1EAF1]">
        <div className="max-w-7xl lg:mx-auto px-8 pt-10">
          <div className="space-y-10">
            <div className=" space-y-10 md:space-y-0 md:space-x-10">
              <div className="space-y-3">
                {disclaimer.map((e, index) => (
                  <div key={index}>
                    <p className="block leading-7 text-base font-bold text-black">
                      {e.title}
                    </p>
                    <p className="block leading-7 text-base font-normal">
                      {e.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="font-normal text-center  pt-4 pb-6 text-[#4F4F4F] text-sm leading-6">
          © {new Date().getFullYear()} PT. Propertree Investa Cendekia. All
          Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;