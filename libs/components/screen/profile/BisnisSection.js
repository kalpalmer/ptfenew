import { useState } from "react";

const BisnisSection = () => {
  const [data, setData] = useState({
    jenisIdentitas: "KTP",
    nomorIdentitas: "31720412345678",
    pendapatan: "< 10Jt/Bulan",
    nomorNpwp: "01.123.456.7-123.456",
  });
  const [editMode, setEditMode] = useState(false);
  const [originalData, setOriginalData] = useState(data);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    setEditMode(false);
    alert("Berhasil menyimpan perubahan Informasi Bisnis");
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
            {editMode
              ? "Edit Data Informasi Bisnis"
              : "Ubah Data Informasi Bisnis"}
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
              Edit Informasi Bisnis
            </button>
          )}
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />
        <div>
          Jenis Identitas:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="jenisIdentitas"
                value={data.jenisIdentitas}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.jenisIdentitas
            )}
          </div>
          <div>
            Nomor Kartu Identitas:{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="nomorIdentitas"
                  value={data.nomorIdentitas}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.nomorIdentitas
              )}
            </div>
          </div>
          <div>
            Pendapatan :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="pendapatan"
                  value={data.pendapatan}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.pendapatan
              )}
            </div>
          </div>
          <div>
            Nomor NPWP :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="nomorNpwp"
                  value={data.nomorNpwp}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.nomorNpwp
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BisnisSection;
