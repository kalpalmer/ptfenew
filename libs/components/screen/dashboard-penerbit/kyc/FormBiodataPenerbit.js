import { useFormContext } from "react-hook-form";
import {
  CardFormStepperDetail,
  CardFormStepperKycBiodata,
  CardFormStepperKycPenerbit,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";

import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";
import { estimasiBiaya } from "@/models";
import { isName, pattern } from "@/helpers/validation";

export default function FormBiodataPenerbit({
  onSubmit,
  onBack,
  currentStep,
  totalSteps,
  isLoading,
}) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <CardFormStepperKycBiodata
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <InputFileMultiple
        picture
        must
        label="Foto Perusahaan"
        name="file"
        mode="append"
        accept={{
          "application/pdf": [".pdf"],
          "image/jpg": [],
          "image/jpeg": [],
          "image/png": [],
        }}
        errMessage={errors.file?.message}
      />
      <Input
        must
        label="Nama Perusahaan"
        placeholder="Nama Perusahaan"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <InputSelect
          must
          label="Jenis Perusahaan"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />
        <InputSelect
          must
          label="Tipe Perusahaan"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />
      </div>
      <div className="rounded-lg  pb-2">
        <p className="inline-flex text-black font-normal text-sm leading-6">
          Berbasis Syariah{" "}
          <span className="text-[#EB5757] font-normal leading-6 text-sm pl-1">
            *
          </span>
        </p>
        <div className="flex items-center space-x-2 pt-3">
          <input
            type="radio"
            id="pria"
            name="jenisKelamin"
            // value={formData.jenis_kelamin}
            // checked={formData.jenis_kelamin === "pria"}
            // onChange={() => handleInputChange("jenis_kelamin", "pria")}
            className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
          />
          <label
            htmlFor="pria"
            className="text-black text-sm font-normal leading-6"
          >
            IYA
          </label>

          <input
            type="radio"
            id="perempuan"
            name="jenisKelamin"
            // value={formData.jenis_kelamin}
            // checked={formData.jenis_kelamin === "perempuan"}
            // onChange={() => handleInputChange("jenis_kelamin", "perempuan")}
            className="w-4 h-4 text-[#1E50AF] border-[#BDBDBD] focus:ring-[#1E50AF] focus:border-[#1E50AF] rounded-md"
          />

          <label
            htmlFor="perempuan"
            className="text-black text-sm font-normal leading-6"
          >
            TIDAK
          </label>
        </div>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <InputSelect
          must
          label="Tempat Pendirian Usaha"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />{" "}
        <Input
          must
          type="date"
          label="Tanggal Pendirian Usaha"
          placeholder="Kode Pos"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
      </div>
      <Input
        must
        label="Email"
        placeholder="Contoh : johndoe@gmail.com"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Email Lain"
        placeholder="Contoh : johndoe@gmail.com"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <TextArea
        must
        label="Deskripsi Singkat Usaha"
        register={register("company_address", {
          required: "Alamat Lengkap Harus Diisi",
        })}
        errMessage={errors.company_address?.message}
      />
      <hr className="border border-[#E0E0E0]" />
      <h1 className="text-[#333333] md:text-base text-sm font-bold leading-7">
        Alamat Perusahaan
      </h1>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <InputSelect
          must
          label="Negara"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />{" "}
        <InputSelect
          must
          label="Provinsi"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />{" "}
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <InputSelect
          must
          label="Kota"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />{" "}
        <Input
          must
          label="Kode Pos"
          placeholder="13850"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <Input
          must
          label="Nomor Handphone Perusahaan"
          placeholder="Nomor Handphone"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
        <Input
          must
          label="Nomor Telpon Perusahaan"
          placeholder="Nomor Telpon"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
      </div>
    </CardFormStepperKycBiodata>
  );
}
