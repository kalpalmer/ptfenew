import { useEffect, useState } from "react";

const SectionDataPerusaaan = () => {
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
        <h1 className="text-black text-base font-bold leading-7 pt-7">
          Data Perusahaan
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
            Logo Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.nama_lengkap}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Deskripsi Singkat Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla eget
            erat eu turpis facilisis elementum. Proin porta sodales pretium.
            Morbi libero lorem, condimentum et rhoncus quis, convallis sed
            tellus. Donec in elit enim. Phasellus eu augue interdum, tincidunt
            magna sed, sodales metus. In non accumsan est. Fusce sed mollis
            elit. Vestibulum vestibulum, metus sit amet suscipit sodales, libero
            mi consectetur sapien, id placerat nibh diam hendrerit mauris.
            Vivamus euismod sit amet purus ac efficitur. Phasellus auctor arcu a
            aliquet faucibus. Duis luctus bibendum purus, consequat molestie
            libero laoreet et.
          </p>
        </div>

        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            KBLI(2017)
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.status_perkawinan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Bidang Usaha
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tempat_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Jenis Perusahaan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tanggal_lahir}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Tanggal Didirikan
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>

        <h1 className="text-black text-base font-bold pt-8 leading-7 ">
          Kontak
        </h1>

        <div>
          <p className="text-[#828282] font-normal text-sm leading-6">
            Nomor Telepon
          </p>
          <div className="text-[#4F4F4F] tex-base font-normal leading-7 my-2">
            08134567891
            <a
              href="/dashboard/profile/verification-phone"
              className="text-[#1E50AF] absolute font-semibold leading-6 text-sm pb-2 ml-2 cursor-pointer"
            >
              Ubah
            </a>
          </div>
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

export default SectionDataPerusaaan;
