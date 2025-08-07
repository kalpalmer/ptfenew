import { Controller, useFormContext } from "react-hook-form";
import { CardFormStepper } from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect } from "@/libs/components/input";
import { isName, pattern } from "@/helpers/validation";
import { estimasiBiaya } from "@/models";
import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";

export default function FormInformasi({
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
    <CardFormStepper
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      title="Form Flipper"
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
      <InputSelect
        must
        label="Tipe Penawaran"
        placeholder="500 Juta"
        selectData={estimasiBiaya}
        register={register("name", {
          required: "Estimasi Biaya Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
      />
      <InputSelect
        must
        label="Estimasi Biaya"
        placeholder="500 Juta"
        selectData={estimasiBiaya}
        register={register("name", {
          required: "Estimasi Biaya Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
      />
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        <Input
          must
          label="Tanggal Mulai"
          type="date"
          placeholder="Presentasi Kembali"
          register={register("name", {
            required: "Tanggal Mulai Harus Dipilih",
          })}
          // errMessage={errors.name?.message}
        />
        <Input
          must
          label="Tanggal Berakhir"
          type="date"
          placeholder="Presentasi Kembali"
          register={register("name", {
            required: "Tanggal Berakhir Harus Dipilih",
          })}
          // errMessage={errors.name?.message}
        />
      </div>
      <Input
        must
        label="Presentasi Kembali"
        placeholder="Presentasi Kembali"
        register={register("name", {
          required: "Presentasi Kembali Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
        errMessage={errors.name?.message}
      />
      <Input
        must
        label="Jaminan Investasi"
        placeholder="Jaminan Investasi"
        register={register("name", {
          required: "Jaminan Investasi Harus Diisi",
          ...isName,
          pattern: { value: pattern.name, message: "Nama Tidak Valid" },
        })}
        errMessage={errors.name?.message}
      />

      {/* <Controller
        name="know_at"
        rules={{
          required: "Pilih Jawaban",
        }}
        render={({ field }) => (
          <InputSelect
            must
            label="Darimana Anda mengetahui flipper property gethome?"
            field={field}
            placeholder="Pilih Jawaban"
            errMessage={errors.know_at?.message}
          />
        )}
      /> */}
    </CardFormStepper>
  );
}
