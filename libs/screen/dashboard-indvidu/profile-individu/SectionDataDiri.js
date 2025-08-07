import { useEffect, useState } from "react";

const SectionDataDiri = () => {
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
    <section className="pt-3 md:p-6 p-4">
      <div className="text-sm md:text-base text-gray-500">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-black text-base font-bold leading-7">
            Data Diri
          </h1>
        </div>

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
            Jenis Kelamin
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.jenis_kelamin}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Status Perkawinan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.status_perkawinan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tempat Lahir
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tempat_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tanggal Lahir
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kewarganegaraan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.kewarganegaraan}
          </p>
        </div>
        {personalData?.tujuan_investasi && (
          <ul>
            <p className="text-[#4F4F4F] font-normal text-sm leading-6">
              Tujuan Investasi
            </p>
            {personalData.tujuan_investasi.map((goal, index) => (
              <li
                key={index}
                className="text-black font-normal text-base leading-7"
              >
                {goal}
              </li>
            ))}
          </ul>
        )}
        <h1 className="text-black text-base font-bold pt-8 leading-7 ">
          Kontak
        </h1>
        <div>
          <p className="text-[#828282] font-normal text-sm leading-6 pt-2">
            Email
          </p>

          <div className="text-[#4F4F4F] tex-base font-normal leading-7 my-2">
            jacksparrow@gmail.com{" "}
            <a
              href="/dashboard-individu/profile-individu/change-email"
              className="text-[#1E50AF] absolute font-semibold leading-6 text-sm pb-2 ml-2 cursor-pointer"
            >
              Ubah
            </a>
          </div>
        </div>
        <div>
          <p className="text-[#828282] font-normal text-sm leading-6">
            Nomor Handphone
          </p>
          <div className="text-[#4F4F4F] tex-base font-normal leading-7 my-2">
            08134567891
            <a
              href="/dashboard-individu/profile-individu/change-phone"
              className="text-[#1E50AF] absolute font-semibold leading-6 text-sm pb-2 ml-2 cursor-pointer"
            >
              Ubah
            </a>
          </div>
        </div>
        <div className="md:py-6 py-4 ">
          <button className="rounded-md border md:w-2/12 p-2 text-[#1E50AF] text-sm leading-6 font-semibold border-[#1E50AF]">
            Ganti Kata Sandi
          </button>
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

export default SectionDataDiri;
