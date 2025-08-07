import { Controller, useFormContext } from "react-hook-form";
import {
  CardFormStepper,
  CardFormStepperDetail,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";
import { isName, pattern } from "@/helpers/validation";
import { estimasiBiaya } from "@/models";
import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";

export default function FormInformasiDetail({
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
    <CardFormStepperDetail
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pengajuan Penawaran"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <InputFileMultiple
        picture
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
        label="Provinsi"
        placeholder="Provinsi"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Kota"
        placeholder="Kota"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Kecamatan"
        placeholder="Kecamatan"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Kelurahan"
        placeholder="Kelurahan"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <TextArea
        must
        label="Alamat Lengkap"
        placeholder="Masukan Alamat Lengkap"
        register={register("company_address", {
          required: "Alamat Lengkap Harus Diisi",
        })}
        errMessage={errors.company_address?.message}
      />
      <Input
        must
        label="Kode Pos"
        placeholder="Kode Pos"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <TextArea
        must
        label="Deskripsi"
        register={register("company_address", {
          required: "Alamat Lengkap Harus Diisi",
        })}
        errMessage={errors.company_address?.message}
      />
    </CardFormStepperDetail>
  );
}
