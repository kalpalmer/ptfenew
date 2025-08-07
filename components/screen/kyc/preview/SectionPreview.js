import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import SectionPersonalDataPreview from "libs/components/screen/kyc/preview/detail-preview/SectionPersonalPreview";
import SectionAlamatPreview from "libs/components/screen/kyc/preview/detail-preview/SectionAlamatPreview";
import SectionDocumentPreview from "libs/components/screen/kyc/preview/detail-preview/SectionDocument";
import SectionJobPreview from "libs/components/screen/kyc/preview/detail-preview/SectionJobPreview";
import SectionBankPreview from "libs/components/screen/kyc/preview/detail-preview/SectionBankPreview";
import ModalKycSuccess from "libs/components/modals/ModalKycSuccess";

const SectionPreview = () => {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const navigateToPreview = () => {
    router.push("/kyc/pratinjau");
  };
  const navigateBackbank = () => {
    router.push("/kyc/tanda-tangan");
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const openModal = () => {
    setIsModalVisible(true);
  };
  const closeModal = () => {
    setIsModalVisible(false);
  };

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 p-4 md:py-0 py-4">
      <div className="lg:flex hidden lg:flex-col bg-[#1E50AF] shadow-lg  w-[358px]  rounded-l-xl">
        <div className="lg:flex lg:flex-col   h-[700px] w-[358px] rounded-l-xl">
          <NavItem
            icon="/icon/User.svg"
            text="1. Data Diri"
            href="/kyc/data-diri"
          />
          <NavItem
            icon="/icon/Location.svg"
            text="2. Alamat"
            href="/kyc/alamat"
          />
          <NavItem
            icon="/icon/File.svg"
            text="3. Dokumen"
            href="/kyc/dokumen"
          />
          <NavItem
            icon="/icon/Job.svg"
            text="4. Pekerjaan"
            href="/kyc/pekerjaan"
          />
          <NavItem icon="/icon/Bank.svg" text="5. Bank" href="/kyc/bank" />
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
            Preview
          </p>
          <SectionPersonalDataPreview />
          <SectionAlamatPreview />
          <SectionDocumentPreview />
          <SectionJobPreview />
          <SectionBankPreview />

          <div className="bg-[#FFEBAC] rounded-lg mt-6">
            <ul className="font-normal text-[#333333] p-4 text-sm list-disc list-outside pl-6">
              <li className="pb-2">
                Kami hanya meminta data Anda yang diperlukan oleh OJK dan untuk
                pembuatan rekening.
              </li>
              <li className="pb-2">
                Pastikan data yang Anda masukan benar dan sesuai dengan
                identitas diri Anda.
              </li>
              <li>
                Kami juga akan menjaga kerahasiaan dan keamanan data Anda.
              </li>
            </ul>
          </div>

          <div className="py-6">
            <label className="inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="form-checkbox cursor-pointer h-5 w-5 text-[#1E50AF]"
                onChange={handleCheckboxChange}
              />

              <span className="ml-2 text-black text-sm leading-7 font-normal">
                Saya menjamin keaslian dan kebenaran data yang telah saya
                berikan. Dengan ini saya menyatakan telah menyetujui{" "}
                <span className="text-[#1E50AF] font-bold leading-6">
                  syarat dan ketentuan pemodal / syarat dan ketentuan penerbit
                  yang berlaku.
                </span>
              </span>
            </label>
          </div>

          <div className="pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackbank}
            >
              Sebelumnya
            </button>
            <button
              className={`${
                isChecked
                  ? "bg-[#1E50AF] text-white"
                  : "bg-[#1E50AF] text-white  cursor-not-allowed"
              } rounded-md p-2 font-semibold leading-6`}
              onClick={openModal}
              disabled={!isChecked}
            >
              Kirim
            </button>
          </div>
        </div>
        {isModalVisible && <ModalKycSuccess onClose={closeModal} />}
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

export default SectionPreview;
