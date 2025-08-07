import { useFormContext } from "react-hook-form";
import {
  CardFormStepperDetail,
  CardFormStepperKycPenanggungJawab,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";

import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";
import { estimasiBiaya } from "@/models";
import { isName, pattern } from "@/helpers/validation";

export default function FormPenanggungJawabPenerbit({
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
    <CardFormStepperKycPenanggungJawab
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <Input
        must
        label="Nama Lengkap"
        placeholder="John Doe"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Nomor KTP"
        placeholder="Nomor KTP"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Jabatan"
        placeholder="Jabatan"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <div className="rounded-lg  pb-2">
        <p className="inline-flex text-black font-normal text-sm leading-6">
          Masa Berlaku{" "}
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
            Seumur Hidup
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
            Berlaku Hingga
          </label>
        </div>
      </div>
      <Input
        must
        label="NPWP Penanggung Jawab"
        placeholder="NPWP"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
    </CardFormStepperKycPenanggungJawab>
  );
}
