import { useEffect, useState } from "react";

const SectionBiodataPenerbit = () => {
  const [editMode, setEditMode] = useState(false);
  const [profileImage, setProfileImage] = useState("/illustration/avatar.jpg");
  const [personalData, setPersonalData] = useState(null);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    setEditMode(false);
    alert("Berhasil menyimpan perubahan Data Diri");
  };

  const handleCancelClick = () => {
    setEditMode(false);
    setData(originalData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/addItem");
        const data = await res.json();
        setPersonalData(data);
      } catch (error) {
        console.error("Failed to fetch personal data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="pt-3 p-4  md:p-8 ">
      <div className="text-sm md:text-base text-gray-500">
        <p className="text-[#828282] font-normal text-sm leading-6">
          Status Profil Penerbit
        </p>
        <p className="text-[#27AE60] font-bold text-base leading-[27px]">
          Verified
        </p>
        <h1 className="text-black text-base font-bold leading-7 pt-7">
          Biodata Penerbit
        </h1>

        {/* Profile Picture */}
        <div className="mb-3 pt-6">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nama Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.nama_lengkap}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Jenis Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.jenis_kelamin}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tipe Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.status_perkawinan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Domisili Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tempat_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tempat Pendirian Usaha
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tanggal Pendirian Usaha
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">Email</p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Email Lain
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
          </p>
        </div>
        <div className="mb-6">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Deskripsi Singkat Usaha
          </p>
          <p className="text-black font-normal text-base leading-7">
            PT. ABC Propertree Land, developer inhouse milik Propertree yang
            bergerak dibidang pembangunan perumahan atau cluster. Akad
            perjanjian dalam proyek ini yaitu jual beli untuk modal akuisisi
            lahan dengan durasi waktu selama 14-18 bulan dengan estimasi ROI
            sebesar 15% pertahun.
          </p>
        </div>

        <h1 className="text-black text-base font-bold leading-7 pb-3">
          Biodata Penerbit
        </h1>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Provinsi
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">Kota</p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kode Pos
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Alamat Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor Handphone Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor Telpon Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>

        <div className="bg-[#FFEBAC] rounded-lg ">
          <p className="px-4 pt-4 text-[#4F4F4F] text-sm leading-6 font-normal">
            Untuk melakukan perubahan data diri, hubungi kami di
          </p>
          <p className="px-4 pb-4 text-sm leading-6">
            <span className="text-[#4F4F4F] font-bold">0821 1118 0602</span>{" "}
            atau{" "}
            <span className="text-[#4F4F4F] font-bold">
              support@propertree.id
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionBiodataPenerbit;
