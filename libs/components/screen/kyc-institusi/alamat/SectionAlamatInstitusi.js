import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const SectionAlamatInstitusi = () => {
  const router = useRouter();
  const menuRef = useRef(null);
  const [address, setAddress] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");
  const [textareaValue2, setTextareaValue2] = useState("");
  const [selectedProvinsi, setSelectedProvinsi] = useState("");
  const [selectedKabupaten, setSelectedKabupaten] = useState("");
  const [selectedProvinsi2, setSelectedProvinsi2] = useState("");
  const [selectedKota2, setSelectedKota2] = useState("");
  const [selectedKecamatan, setSelectedKecamatan] = useState("");
  const [selectedKecamatan2, setSelectedKecamatan2] = useState("");
  const [selectedKelurahan, setSelectedKelurahan] = useState("");
  const [selectedKelurahan2, setSelectedKelurahan2] = useState("");
  const [kodePos, setKodePos] = useState("");
  const [kodePos2, setKodePos2] = useState("");
  const [provinsiList, setProvinsiList] = useState([]);
  const [provinsiListDomisili, setProvinsiListDomisili] = useState([]);
  const [kabupatenList, setKabupatenList] = useState([]);
  const [kotaListDomisili, setKotaListDomisili] = useState([]);
  const [kecamatanList, setKecamatanList] = useState([]);
  const [kecamatanListDomisili, setKecamatanListDomisili] = useState([]);
  const [kelurahanList, setKelurahanList] = useState([]);
  const [kelurahanListDomisili, setKelurahanListDomisili] = useState([]);
  const navigateToDoc = () => {
    router.push("/kyc-institusi/dokumen-perusahaan");
  };
  const navigateBackPersonal = () => {
    router.push("/kyc-institusi/data-perusahaan");
  };
  const handleCheckboxChange = () => {
    setAddress(!address);
  };
  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };
  const handleButtonClick1 = () => {
    setIsOpen1(!isOpen1);
  };
  const handleButtonClick2 = () => {
    setIsOpen2(!isOpen2);
  };
  const handleButtonClick3 = () => {
    setIsOpen3(!isOpen3);
  };
  const handleButtonClick4 = () => {
    setIsOpen4(!isOpen4);
  };
  const handleButtonClick5 = () => {
    setIsOpen5(!isOpen5);
  };
  const handleButtonClick6 = () => {
    setIsOpen6(!isOpen6);
  };
  const handleButtonClick7 = () => {
    setIsOpen7(!isOpen7);
  };
  const handleTextareaChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length <= 100) {
      setTextareaValue(newValue);
      localStorage.setItem("textareaValue", newValue);
    }
  };

  // Open Textarea Alamat lengkap Save Data Temporary
  const handleTextareaChange2 = (e) => {
    const newValue2 = e.target.value;
    if (newValue2.length <= 100) {
      setTextareaValue2(newValue2);
      localStorage.setItem("textareaValue2", newValue2);
    }
  };

  // Open Handle Dropdown Click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsOpen1(false);
        setIsOpen2(false);
        setIsOpen3(false);
        setIsOpen4(false);
        setIsOpen5(false);
        setIsOpen6(false);
        setIsOpen7(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  // Close Handle Dropdown Click

  useEffect(() => {
    const storedData = localStorage.getItem("textareaValue");
    if (storedData) {
      setTextareaValue(storedData);
    }
  }, []);
  useEffect(() => {
    const storedData = localStorage.getItem("textareaValue2");
    if (storedData) {
      setTextareaValue2(storedData);
    }
  }, []);
  // Open Textarea Alamat lengkap Save Data Temporary

  // Open Dropdown Provinsi Save Data Temporary
  const handleProvinsiChange = (provinsi) => {
    setSelectedProvinsi(provinsi);
    setIsOpen(false);
    localStorage.setItem("selectedProvinsi", provinsi);
  };

  useEffect(() => {
    const storedProvinsi = localStorage.getItem("selectedProvinsi");
    if (storedProvinsi) {
      setSelectedProvinsi(storedProvinsi);
    }
  }, []);
  // Open Dropdown Provinsi Save Data Temporary

  // Open Dropdown Provinsi Save Data Temporary
  const handleKecamatanChange = (kecamatan) => {
    setSelectedKecamatan(kecamatan);
    setIsOpen2(false);
    localStorage.setItem("selectedKecamatan", kecamatan);
  };

  useEffect(() => {
    const storedKecamatan = localStorage.getItem("selectedKecamatan");
    if (storedKecamatan) {
      setSelectedKecamatan(storedKecamatan);
    }
  }, []);
  // Open Dropdown Provinsi Save Data Temporary

  // Open Dropdown Provinsi2 Save Data Temporary

  const handleProvinsiDomisiliChange = (provinsi_domisili) => {
    setSelectedProvinsi2(provinsi_domisili);
    setIsOpen4(false);
    localStorage.setItem("selectedProvinsi2", provinsi_domisili);
  };

  useEffect(() => {
    const storedProvinsi2 = localStorage.getItem("selectedProvinsi2");
    if (storedProvinsi2) {
      setSelectedProvinsi2(storedProvinsi2);
    }
  }, []);
  // Open Dropdown Provinsi2 Save Data Temporary

  // Open Dropdown Kota Save Data Temporary
  const handleKabupatenChange = (kabupaten) => {
    setSelectedKabupaten(kabupaten);
    setIsOpen1(false);
    localStorage.setItem("selectedKabupaten", kabupaten);
  };

  useEffect(() => {
    const storedKabupaten = localStorage.getItem("selectedKabupaten");
    if (storedKabupaten) {
      setSelectedKabupaten(storedKabupaten);
    }
  }, []);
  // Close Dropdown Kota Save Data Temporary

  // Open Dropdown Kota2 Save Data Temporary
  const handleKotaChangeDomisili = (kota_domisili) => {
    setSelectedKota2(kota_domisili);
    setIsOpen5(false);

    localStorage.setItem("selectedKota2", kota_domisili);
  };

  useEffect(() => {
    const storedKota2 = localStorage.getItem("selectedKota2");
    if (storedKota2) {
      setSelectedKota2(storedKota2);
    }
  }, []);
  // Close Dropdown Kota2 Save Data Temporary

  // Open Dropdown Kecamatan2 Save Data Temporary
  const handleKecamatanChangeDomisili = (kecamatan_domisili) => {
    setSelectedKecamatan2(kecamatan_domisili);
    setIsOpen6(false);

    localStorage.setItem("selectedKecamatan2", kecamatan_domisili);
  };

  useEffect(() => {
    const storedKecamatan2 = localStorage.getItem("selectedKecamatan2");
    if (storedKecamatan2) {
      setSelectedKecamatan2(storedKecamatan2);
    }
  }, []);
  // Close Dropdown Kecamatan2 Save Data Temporary

  // Open Dropdown Kelurahan1 Save Data Temporary
  const handleKelurahanChange = (kelurahan) => {
    setSelectedKelurahan(kelurahan);
    setIsOpen3(false);
    localStorage.setItem("selectedKelurahan", kelurahan);
  };

  useEffect(() => {
    const storedKelurahan = localStorage.getItem("selectedKelurahan");
    if (storedKelurahan) {
      setSelectedKelurahan(storedKelurahan);
    }
  }, []);
  // Close Dropdown Kelurahan1 Save Data Temporary

  // Open Dropdown Kelurahan2 Save Data Temporary
  const handleKelurahanChangeDomisili = (kelurahan_domisili) => {
    setSelectedKelurahan2(kelurahan_domisili);
    setIsOpen7(false);

    localStorage.setItem("selectedKelurahan2", kelurahan_domisili);
  };

  useEffect(() => {
    const storedKelurahan2 = localStorage.getItem("selectedKelurahan2");
    if (storedKelurahan2) {
      setSelectedKelurahan2(storedKelurahan2);
    }
  }, []);
  // Close Dropdown Kelurahan Save Data Temporary

  // Open Post Data to JSON
  const handleClickButton = async () => {
    try {
      const apiEndpoint = "/api/alamat";

      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          alamat_lengkap_ktp: textareaValue,
          provinsi: selectedProvinsi,
          kota: selectedKabupaten,
          kecamatan: selectedKecamatan,
          kelurahan: selectedKelurahan,
          kode_pos: kodePos,
          alamat_lengkap_domisili: address ? textareaValue2 : "",
          provinsi_domisili: address ? selectedProvinsi2 : "",
          kota_domisili: address ? selectedKota2 : "",
          kecamatan_domisili: address ? selectedKecamatan2 : "",
          kelurahan_domisili: address ? selectedKelurahan2 : "",
          kode_pos_domisili: address ? kodePos2 : "",
        }),
      });

      if (response.ok) {
        console.log("Item added successfully!");
      } else {
        console.error("Failed to add item");
      }

      navigateToDoc();
    } catch (error) {
      console.error(error);
    }
  };
  // Close Post Data to JSON

  // Provinces Data
  useEffect(() => {
    const fetchProvinsi = async () => {
      try {
        const response = await fetch("/api/wilayah");
        if (response.ok) {
          const data = await response.json();
          setProvinsiList(data);
          setProvinsiListDomisili(data);
        } else {
          console.error("Failed to fetch provinsi data");
        }
      } catch (error) {
        console.error("Error fetching provinsi data:", error);
      }
    };

    fetchProvinsi();
  }, []);

  // Regencies Data
  useEffect(() => {
    const fetchKabupaten = async () => {
      try {
        const response = await fetch("/api/regencies");
        if (response.ok) {
          const data = await response.json();
          setKabupatenList(data);
          setKotaListDomisili(data);
        } else {
          console.error("Failed to fetch provinsi data");
        }
      } catch (error) {
        console.error("Error fetching provinsi data:", error);
      }
    };

    fetchKabupaten();
  }, []);

  // District Data
  useEffect(() => {
    const fetchKecamatan = async () => {
      try {
        const response = await fetch("/api/district");
        if (response.ok) {
          const data = await response.json();
          setKecamatanList(data);
          setKecamatanListDomisili(data);
        } else {
          console.error("Failed to fetch provinsi data");
        }
      } catch (error) {
        console.error("Error fetching provinsi data:", error);
      }
    };

    fetchKecamatan();
  }, []);

  // Villages Data
  useEffect(() => {
    const fetchKelurahan = async () => {
      try {
        const response = await fetch("/api/villages");
        if (response.ok) {
          const data = await response.json();
          setKelurahanList(data);
          setKelurahanListDomisili(data);
        } else {
          console.error("Failed to fetch provinsi data");
        }
      } catch (error) {
        console.error("Error fetching provinsi data:", error);
      }
    };

    fetchKelurahan();
  }, []);

  return (
    <section className="flex flex-col-reverse lg:w-10/12 md:flex-row  md:mt-6 p-4 md:py-0 py-4">
      <div className="lg:flex hidden lg:flex-col bg-[#1E50AF] shadow-lg w-[358px]  rounded-l-xl">
      <div className="lg:flex lg:flex-col h-[700px] w-[358px] rounded-l-xl">
          <NavItem
            icon="/icon/User.svg"
            text="1. Data Perusahaan"
            href="/kyc-institusi/data-perusahaan"
          />
          <NavItem
            icon="/icon/Location.svg"
            text="2. Alamat Perusahaan"
            href="/kyc-institusi/alamat-perusahaan"
          />
          <NavItem
            icon="/icon/File.svg"
            text="3. Dokumen Perusahaan"
            href="/kyc-institusi/dokumen-perusahaan"
          />
          <NavItem
            icon="/icon/Job.svg"
            text="4. Data Direktur"
            href="/kyc-institusi/data-direktur"
          />
          <NavItem icon="/icon/Bank.svg" text="5. Aset dan Profit" href="/kyc-institusi/aset-profit" />
          <NavItem
            icon="/icon/Signature.svg"
            text="6. Tanda Tangan"
            href="/kyc-institusi/signature"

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
            Alamat Perusahaan
          </p>
          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Alamat Lengkap Sesuai Akta{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <textarea
              value={textareaValue}
              onChange={handleTextareaChange}
              placeholder="Contoh: Jl. Angsana 1 Blok Annur No.44 RT.10 RW.3"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            />
            <p className="text-[#828282] text-end font-normal text-sm leading-6">
              {textareaValue.length}/100
            </p>
          </div>

          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Provinsi{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClick}
            >
              <input
                type="text"
                placeholder="Pilih Provinsi"
                value={selectedProvinsi}
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpen && (
              <div
                ref={menuRef}
                className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {provinsiList.map((provinsi) => (
                  <p
                    key={provinsi.id}
                    className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                    onClick={() => handleProvinsiChange(provinsi.name)}
                  >
                    {provinsi.name}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kota{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClick1}
            >
              <input
                type="text"
                value={selectedKabupaten}
                placeholder="Pilih Kota"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpen1 && (
              <div
                ref={menuRef}
                className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {kabupatenList.map((kabupaten) => (
                  <p
                    key={kabupaten.id}
                    className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                    onClick={() => handleKabupatenChange(kabupaten.name)}
                  >
                    {kabupaten.name}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kecamatan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClick2}
            >
              <input
                type="text"
                value={selectedKecamatan}
                placeholder="Pilih Kecamatan"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpen2 && (
              <div
                ref={menuRef}
                className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {kecamatanList.map((kecamatan) => (
                  <p
                    key={kecamatan.id}
                    className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                    onClick={() => handleKecamatanChange(kecamatan.name)}
                  >
                    {kecamatan.name}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="relative rounded-lg pt-6">
            <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kelurahan{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </label>

            <div
              className="relative cursor-pointer"
              onClick={handleButtonClick3}
            >
              <input
                type="text"
                value={selectedKelurahan}
                placeholder="Pilih Kelurahan"
                className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
              />
              <img
                src="/icon/InputIcon.svg"
                className="absolute right-2 top-2 transform"
                alt="Input Icon"
              />
            </div>
            {isOpen3 && (
              <div
                ref={menuRef}
                className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
              >
                {kelurahanList.map((kelurahan) => (
                  <p
                    key={kelurahan.id}
                    className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                    onClick={() => handleKelurahanChange(kelurahan.name)}
                  >
                    {kelurahan.name}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg pt-6">
            <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
              Kode Pos{" "}
              <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                *
              </span>
            </p>
            <input
              type="text"
              value={kodePos}
              onChange={(e) => setKodePos(e.target.value)}
              placeholder="Contoh 12520"
              className="w-full rounded-md border p-2 border-[#BDBDBD]"
            />
          </div>
          <div className="pt-6 ">
            <label className="inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={address}
                onChange={handleCheckboxChange}
                className="form-checkbox cursor-pointer h-5 w-5 text-[#1E50AF] border-[#BDBDBD]"
              />

              <span className="ml-2 text-black text-sm leading-6 font-normal">
                Alamat Domisili Berbeda dengan Alamat di Akta
              </span>
            </label>
          </div>
          {address && (
            <>
              <div className="rounded-lg pt-6">
                <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Alamat Operasional{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </p>
                <textarea
                  value={textareaValue2}
                  onChange={handleTextareaChange2}
                  placeholder="Contoh: Jl. Angsana 1 Blok Annur No.44 RT.10 RW.3"
                  className="w-full rounded-md border p-2 border-[#BDBDBD]"
                />
                <p className="text-[#828282] text-end font-normal text-sm leading-6">
                  {textareaValue2.length}/100
                </p>
              </div>

              <div className="relative rounded-lg pt-6">
                <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Provinsi{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </label>

                <div
                  className="relative cursor-pointer"
                  onClick={handleButtonClick4}
                >
                  <input
                    type="text"
                    value={selectedProvinsi2}
                    placeholder="Pilih Provinsi"
                    className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
                  />
                  <img
                    src="/icon/InputIcon.svg"
                    className="absolute right-2 top-2 transform"
                    alt="Input Icon"
                  />
                </div>
                {isOpen4 && (
                  <div
                    ref={menuRef}
                    className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
                  >
                    {provinsiListDomisili?.map((provinsi_domisili) => (
                      <p
                        key={provinsi_domisili.id}
                        className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                        onClick={() =>
                          handleProvinsiDomisiliChange(provinsi_domisili.name)
                        }
                      >
                        {provinsi_domisili.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative rounded-lg pt-6">
                <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Kota{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </label>

                <div
                  className="relative cursor-pointer"
                  onClick={handleButtonClick5}
                >
                  <input
                    type="text"
                    value={selectedKota2}
                    placeholder="Pilih Kota"
                    className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
                  />
                  <img
                    src="/icon/InputIcon.svg"
                    className="absolute right-2 top-2 transform"
                    alt="Input Icon"
                  />
                </div>
                {isOpen5 && (
                  <div
                    ref={menuRef}
                    className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
                  >
                    {kotaListDomisili?.map((kota_domisili) => (
                      <p
                        key={kota_domisili.id}
                        className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                        onClick={() =>
                          handleKotaChangeDomisili(kota_domisili.name)
                        }
                      >
                        {kota_domisili.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative rounded-lg pt-6">
                <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Kecamatan{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </label>

                <div
                  className="relative cursor-pointer"
                  onClick={handleButtonClick6}
                >
                  <input
                    type="text"
                    value={selectedKecamatan2}
                    placeholder="Pilih Kecamatan"
                    className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
                  />
                  <img
                    src="/icon/InputIcon.svg"
                    className="absolute right-2 top-2 transform"
                    alt="Input Icon"
                  />
                </div>
                {isOpen6 && (
                  <div
                    ref={menuRef}
                    className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
                  >
                    {kecamatanListDomisili?.map((kecamatan_domisili) => (
                      <p
                        key={kecamatan_domisili.id}
                        className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                        onClick={() =>
                          handleKecamatanChangeDomisili(kecamatan_domisili.name)
                        }
                      >
                        {kecamatan_domisili.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative rounded-lg pt-6">
                <label className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Kelurahan{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </label>

                <div
                  className="relative cursor-pointer"
                  onClick={handleButtonClick7}
                >
                  <input
                    value={selectedKelurahan2}
                    type="text"
                    placeholder="Pilih Kelurahan"
                    className="w-full rounded-md border p-2 cursor-pointer border-[#BDBDBD]"
                  />
                  <img
                    src="/icon/InputIcon.svg"
                    className="absolute right-2 top-2 transform"
                    alt="Input Icon"
                  />
                </div>
                {isOpen7 && (
                  <div
                    ref={menuRef}
                    className="z-20 absolute max-h-40 normal-case overflow-y-auto pr-2 mt-2 w-full bg-white border rounded-md shadow-lg"
                  >
                    {kelurahanListDomisili?.map((kelurahan_domisili) => (
                      <p
                        key={kelurahan_domisili.id}
                        className="py-3 px-3 hover:bg-[#F3F8FC] block text-sm text-black font-normal leading-6 cursor-pointer capitalize"
                        onClick={() =>
                          handleKelurahanChangeDomisili(kelurahan_domisili.name)
                        }
                      >
                        {kelurahan_domisili.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-lg pt-6">
                <p className="inline-flex text-black pb-2 font-normal text-sm leading-6">
                  Kode Pos{" "}
                  <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
                    *
                  </span>
                </p>
                <input
                  type="text"
                  value={kodePos2}
                  onChange={(e) => setKodePos2(e.target.value)}
                  placeholder="Contoh 12520"
                  className="w-full rounded-md border p-2 border-[#BDBDBD]"
                />
              </div>
            </>
          )}

          <div className="pt-6  pb-7 flex justify-between">
            <button
              className="bg-white hover:bg-[#F3F8FC] text-[#1E50AF] rounded-md p-2 font-semibold leading-6"
              onClick={navigateBackPersonal}
            >
              Sebelumnya
            </button>
            <button
              className="bg-[#1E50AF] text-white rounded-md p-2 font-semibold leading-6"
              onClick={handleClickButton}
            >
              Selanjutnya
            </button>
          </div>
        </div>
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

const handler = (req, res) => {
  res.status(200).json;
};

export default SectionAlamatInstitusi;
