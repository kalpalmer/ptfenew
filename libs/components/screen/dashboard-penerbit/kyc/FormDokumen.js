import { useFormContext } from "react-hook-form";
import {
  CardFormStepperKycAsetPenerbit,
  CardFormStepperKycDokumenPenerbit,
  CardFormStepperKycProfitPenerbit,
} from "@/libs/components/card/CardForm";
import { Input, InputRadio, InputSelect, TextArea } from "@/libs/components/input";
import { InputFileMultiple } from "@/libs/components/input/InputFileMultiple";
import { estimasiBiaya } from "@/models";
import { isName, pattern } from "@/helpers/validation";

export default function FormDokumenPenerbit({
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
    <CardFormStepperKycDokumenPenerbit
      onSubmit={onSubmit}
      onBack={onBack}
      currentStep={currentStep}
      totalSteps={totalSteps}
      isLoading={isLoading}
      subtitle="Form Pendaftaran Penerbit di Platform Propertree.id"
      description="Masukkan informasi kontak dan jawaban Anda dibawah"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputFileMultiple
          picture
          label="Dokumen Akta Pendirian Usaha"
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
        <InputFileMultiple
          picture
          label="Dokumen Akta Pendirian Terakhir"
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
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputFileMultiple
          picture
          label="Dokumen SK Kemenkumham"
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
        <InputFileMultiple
          picture
          label="Dokumen SIUP/NIB"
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
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputFileMultiple
          picture
          label="Dokumen NPWP Perusahaan"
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
        <InputFileMultiple
          picture
          label="KTP Direktur Utama"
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
      </div>
    </CardFormStepperKycDokumenPenerbit>
  );
}
