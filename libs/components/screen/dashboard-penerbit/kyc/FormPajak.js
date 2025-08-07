import { useFormContext } from "react-hook-form";
import {
  CardFormStepperDetail,
  CardFormStepperKycPajak,
  CardFormStepperKycPenerbit,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";

import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";
import { estimasiBiaya } from "@/models";
import { isName, pattern } from "@/helpers/validation";

export default function FormPajakPenerbit({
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
    <CardFormStepperKycPajak
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <InputSelect
          must
          label="Kode Akun Pajak"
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
          label="Kode LKPBU"
          placeholder="Pilih Salah Satu"
          selectData={estimasiBiaya}
          register={register("name", {
            required: "Estimasi Biaya Harus Diisi",
            ...isName,
            pattern: { value: pattern.name, message: "Nama Tidak Valid" },
          })}
        />
      </div>
      <Input
        must
        label="NPWP Perusahaan"
        placeholder="Contoh : johndoe@gmail.com"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        type="date"
        label="Tanggal Registrasi NPWP Perusahaan"
        placeholder="Contoh : johndoe@gmail.com"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Nomor SIUP"
        placeholder="Nomor SIUP"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        must
        label="Nomor Akta Pendirian Usaha"
        placeholder="Nomor SIUP"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
      <Input
        opsi
        label="NIB"
        placeholder="Nomor NIB"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
    </CardFormStepperKycPajak>
  );
}
