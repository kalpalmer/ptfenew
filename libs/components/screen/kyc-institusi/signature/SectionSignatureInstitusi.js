
import { useRouter } from "next/navigation";
import { useState } from "react";

import Link from 'next/link';

const SectionSignatureInstitusi = () => {
  const router = useRouter();
  const [signatureImage, setSignatureImage] = useState(null);
  const navigateToPreview = () => {
    router.push("/kyc/pratinjau");
  };
  const navigateBackbank = () => {
    router.push("/kyc-institusi/aset-profit");
  };

  const handleSignatureSave = (dataUrl) => {
    setSignatureImage(dataUrl);
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 p-4 md:py-0 py-4">
      <div className="lg:flex hidden lg:flex-col bg-[#1E50AF] shadow-lg  w-[358px]  rounded-l-xl">
      <div className="lg:flex lg:flex-col h-[700px] w-[358px] rounded-l-xl">
          <NavItem
            icon="/icon/User.svg"
            text="1. Data Perusahaan"
            href="/kyc-institusi/data-perusahaan"
          />
          <NavItem
            icon="/icon/Location.svg"
            text="2. Alamat Perusahaan"
            href="/kyc-institusi/alamat-perusahaan"
          />
          <NavItem
            icon="/icon/File.svg"
            text="3. Dokumen Perusahaan"
            href="/kyc-institusi/dokumen-perusahaan"
          />
          <NavItem
            icon="/icon/Job.svg"
            text="4. Data Direktur"
            href="/kyc-institusi/data-direktur"
          />
          <NavItem icon="/icon/Bank.svg" text="5. Aset dan Profit" href="/kyc-institusi/aset-profit" />
          <NavItem
            icon="/icon/Signature.svg"
            text="6. Tanda Tangan"
            href="/kyc/tanda-tangan"
          />
          <NavItem
            icon="/icon/Preview.svg"
            text="Preview"
            href="/kyc/pratinjau"
          />
        </div>
      </div>
      <div className="bg-white lg:w-full bg-no-repeat shadow-md  bg-cover bg-center rounded-r">
        <div className="px-6 flex flex-col">
          <p className="text-[#4F4F4F] pt-10 font-semibold text-xl leading-8">
            Tanda Tangan
          </p>

          <div className="rounded-xl border-[#E0E0E0] mt-6 flex justify-center  h-[637px]  bg-[#180E29]">
            <img src="/logo/digisign-white 1.png" className="mx-auto my-auto" />
          </div>

          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackbank}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={navigateToPreview}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
const NavItem = ({ icon, text, href }) => (
  <Link href={{ pathname: href }}>
  <div className="px-9 inline-flex pt-6">
    <img src={icon} className="w-6 h-6" alt="icon" />
    <p className="text-white text-base font-bold leading-7 justify-center px-3">
      {text}
    </p>
  </div>
  </Link>
);

export default SectionSignatureInstitusi;
