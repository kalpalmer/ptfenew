import { useEffect, useState } from "react";

const DataDiriSection = () => {
  const [data, setData] = useState({
    nama: "Ilham Fawaz",
    tanggalLahir: "04 Juni 1998",
    jenisKelamin: "Laki-laki",
    alasanInvestasi: "Pensiun",
    pekerjaan: "System Analyst",
    email: "ilhmfwaz02@gmail.com",
    nomorHP: "085854200294",
  });
  const [editMode, setEditMode] = useState(false);
  const [originalData, setOriginalData] = useState(data);
  const [profileImage, setProfileImage] = useState("/illustration/avatar.jpg");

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

  return (
    <section className="bg-white p-4 md:p-8 rounded">
      <div className="space-y-4 text-sm md:text-base text-gray-500">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-base md:text-lg font-semibold text-black">
            {editMode ? "Edit Data Diri" : "Ubah Data Diri"}
          </h1>
          {editMode ? (
            <>
              <div className="flex flex-row">
                <button
                  onClick={handleCancelClick}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Batal Edit
                </button>
                <button
                  onClick={handleSaveClick}
                  className="bg-green-500 text-white px-4 py-2 rounded ml-2"
                >
                  Simpan
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={handleEditClick}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Edit Data Diri
            </button>
          )}
        </div>

        <hr className="border border-gray-300 rounded-full w-full " />
        {/* Profile Picture */}
        <div className="mb-4">
          {editMode ? (
            <>
              <p className="mb-2">Silahkan pilih foto</p>
              <input
                type="file"
                name="profileImage"
                onChange={handleImageChange}
              />
            </>
          ) : (
            <img
              src={profileImage}
              alt="Profile"
              className="mr-auto rounded-full object-cover object-center w-28 h-28"
            />
          )}
        </div>

        <div>
          Nama:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="nama"
                value={data.nama}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.nama
            )}
          </div>
        </div>
        <div>
          <p className="text-black">Tanggal Lahir:{" "}</p>
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="date"
                name="tanggalLahir"
                value={data.tanggalLahir}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.tanggalLahir
            )}
          </div>
        </div>
        <div>
          Jenis Kelamin:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="jenisKelamin"
                value={data.jenisKelamin}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.jenisKelamin
            )}
          </div>
        </div>
        <div>
          Alasan Investasi:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="alasanInvestasi"
                value={data.alasanInvestasi}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.alasanInvestasi
            )}
          </div>
        </div>
        <div>
          Pekerjaan:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="pekerjaan"
                value={data.pekerjaan}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.pekerjaan
            )}
          </div>
        </div>
        <hr className="border border-gray-300 rounded-full w-full" />
        <div>
          Email:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.email
            )}
          </div>
        </div>
        <div>
          Nomor HP:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="nomorHP"
                value={data.nomorHP}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.nomorHP
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataDiriSection;
