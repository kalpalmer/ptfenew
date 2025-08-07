import { useEffect, useState } from "react";

const SectionPenanggungJawabPenerbit = () => {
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
        <h1 className="text-black text-base font-bold leading-7 pt-3">
          Penanggung Jawab Perusahaan
        </h1>

        {/* Profile Picture */}
        <div className="mb-3 pt-6">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
         Nama Lengkap
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.nama_lengkap}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
         Jabatan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.jenis_kelamin}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
       Nomor KTP 
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.status_perkawinan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
       Masa Berlaku KTP
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tempat_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
           NPWP Penanggung Jawab
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Nomor Passport
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
         Tanggal Kadaluarsa Passport
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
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

export default SectionPenanggungJawabPenerbit;
