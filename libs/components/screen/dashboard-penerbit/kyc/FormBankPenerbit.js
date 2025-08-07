import { useFormContext } from "react-hook-form";
import {
  CardFormStepperKycBankPenerbit,
} from "@/libs/components/card/CardForm";
import { Input } from "@/libs/components/input";


export default function FormBankPenerbit({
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
    <CardFormStepperKycBankPenerbit
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          must
          label="Nomor Bank Perusahaan"
          placeholder="Nomor Bank"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
        <Input
          must
          label="Nama Pemilik Rekening Perusahaan"
          placeholder="Nama Pemilik"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
        />
      </div>
      <Input
        must
        label="Nomor Rekening Perusahaan"
        placeholder="Nomor Rekening"
        register={register("name", {
          required: "Tanggal Mulai Harus Dipilih",
        })}
      />
    </CardFormStepperKycBankPenerbit>
  );
}
