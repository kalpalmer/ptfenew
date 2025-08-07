import { useState } from "react";

const AlamatSection = () => {
  const [data, setData] = useState({
    alamat: "Jl. K.H.M. Yusuf Raya, Permata Green Sentosa",
    kodePos: "16411",
    desaKelurahan: "Sukmajaya",
    kecamatan: "Sukmajaya",
    kabupatenKota: "Depok",
    provinsi: "Jawa Barat",
  });
  const [editMode, setEditMode] = useState(false);
  const [originalData, setOriginalData] = useState(data);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    setEditMode(false);
    alert("Berhasil menyimpan perubahan Alamat");
  };

  const handleCancelClick = () => {
    setEditMode(false);
    setData(originalData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  return (
    <section className="bg-white p-4 md:p-8 rounded">
      <div className="space-y-4 text-sm md:text-base text-gray-500">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-base md:text-lg font-semibold text-black">
            {editMode ? "Edit Data Alamat" : "Ubah Data Alamat"}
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
              Edit Alamat
            </button>
          )}
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />
        <div>
          Alamat:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="alamat"
                value={data.alamat}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.alamat
            )}
          </div>
          <div>
            Kode Pos:{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="kodePos"
                  value={data.kodePos}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.kodePos
              )}
            </div>
          </div>
          <div>
            Desa / Kelurahan :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="desaKelurahan"
                  value={data.desaKelurahan}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.desaKelurahan
              )}
            </div>
          </div>
          <div>
            Kecamatan :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="kecamatan"
                  value={data.kecamatan}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.kecamatan
              )}
            </div>
          </div>
          <div>
            Kabupaten / Kota :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="kabupatenKota"
                  value={data.kabupatenKota}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.kabupatenKota
              )}
            </div>
          </div>
          <div>
            Provinsi :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="provinsi"
                  value={data.provinsi}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.provinsi
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlamatSection;
