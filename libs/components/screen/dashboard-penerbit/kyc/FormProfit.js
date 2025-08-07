import { useFormContext } from "react-hook-form";
import {
  CardFormStepperKycAsetPenerbit,
  CardFormStepperKycProfitPenerbit,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";
import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";
import { estimasiBiaya } from "@/models";
import { isName, pattern } from "@/helpers/validation";

export default function FormProfitPenerbit({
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
    <CardFormStepperKycProfitPenerbit
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <InputSelect
        must
        label="Profit Aset 1 Tahun Terakhir"
        placeholder="Pilih Salah Satu"
        selectData={estimasiBiaya}
        register={register("name", {
          required: "Estimasi Biaya Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
      />{" "}
      <InputSelect
        opsi
        label="Profit Aset 2 Tahun Terakhir "
        placeholder="Pilih Salah Satu"
        selectData={estimasiBiaya}
        register={register("name", {
          required: "Estimasi Biaya Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
      />{" "}
      <InputSelect
        opsi
        label="Profit Aset 3 Tahun Terakhir "
        placeholder="Pilih Salah Satu"
        selectData={estimasiBiaya}
        register={register("name", {
          required: "Estimasi Biaya Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
      />{" "}
      <p className="bg-[#FFEBAC] rounded-lg text-sm font-normal leading-6 p-4 text-[#4F4F4F]">
        *Hanya isi Profit Operasional 2 atau 3 tahun terakhir jika memang
        perusahaan sudah berjalan 2 atau 3 tahun
      </p>
    </CardFormStepperKycProfitPenerbit>
  );
}
