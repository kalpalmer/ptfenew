import React, { useState } from "react";

const BankSection = () => {
  const [data, setData] = useState({
    namaBank: "Bank BSI",
    nomorRekening: "1234 5678 9123 4567",
    cabangBank: "Margonda",
    namaPemilikRekening: "ILHAM FAWAZ",
  });
  const [editMode, setEditMode] = useState(false);
  const [originalData, setOriginalData] = useState(data);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    setEditMode(false);
    alert("Berhasil menyimpan perubahan Rekening Bank");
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
            {editMode ? "Edit Data Rekening Bank" : "Ubah Data Rekening Bank"}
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
              Edit Rekening Bank
            </button>
          )}
        </div>
        <hr className="border border-gray-300 rounded-full w-full " />
        <div>
          Nama Bank:{" "}
          <div className="text-base text-black my-2">
            {editMode ? (
              <input
                type="text"
                name="namaBank"
                value={data.namaBank}
                onChange={handleChange}
                className="border border-blue-200 rounded py-1 px-2"
              />
            ) : (
              data.namaBank
            )}
          </div>
          <div>
            Nomor Rekening:{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="nomorRekening"
                  value={data.nomorRekening}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.nomorRekening
              )}
            </div>
          </div>
          <div>
            Cabang Bank :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="cabangBank"
                  value={data.cabangBank}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.cabangBank
              )}
            </div>
          </div>
          <div>
            Nama Pemilik Rekening :{" "}
            <div className="text-base text-black my-2">
              {editMode ? (
                <input
                  type="text"
                  name="namaPemilikRekening"
                  value={data.namaPemilikRekening}
                  onChange={handleChange}
                  className="border border-blue-200 rounded py-1 px-2"
                />
              ) : (
                data.namaPemilikRekening
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BankSection;
