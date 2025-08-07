import { useEffect, useState } from "react";

const SectionAlamatPerusahaan = () => {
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
        {/* Profile Picture */}
        <div className="mb-3 pt-6">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Alamat Lengkap Sesuai Akta
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.nama_lengkap}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Provinsi
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.nama_lengkap}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kabupaten/Kota
          </p>
          <p className="text-black font-normal text-base leading-7">Lorem</p>
        </div>

        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kecamatan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.status_perkawinan}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kelurahan
          </p>
          <p className="text-black font-normal text-base leading-7">
            {personalData?.tempat_lahir}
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
            Alamat Operasional
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Provinsi
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">Kota</p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kecamatan
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kelurahan
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
        <div className="mb-3">
          <p className="text-[#828282] font-normal text-sm leading-6 ">
            Kode Pos
          </p>
          <p className="text-black font-normal text-base leading-7">1-1-21</p>
        </div>
      </div>
    </section>
  );
};

export default SectionAlamatPerusahaan;
