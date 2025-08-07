"use client";

import { FormProvider, useForm } from "react-hook-form";
import NavbarPenerbit from "../../NavbarPenerbit";
import { useState } from "react";
import { filterFormData } from "@/helpers/filterFormData";
import useStore from "@/stores/useFormState";
import BackToTop from "@/libs/components/layouts/footer/BackToTop";
import FormInformasi from "./FormPengajuanPenawaran";
import FormInformasiDetail from "./FormInformasiDetail";

export default function FormPenawaranViews() {
  const [step, setStep] = useState(1);

  const totalStep = 2;
  const [isLoading, setLoading] = useState(false);
  const [formData, setFormData] = useStore((state) => [
    state.flipper,
    state.setFlipper,
  ]);
  const methods = useForm({
    defaultValues: filterFormData(formData),
    mode: "onChange",
  });
  const { handleSubmit, control, reset, setError } = methods;
  const setErrors = (errors) => {
    errors.forEach(function (error) {
      setError(error.key, { message: error.message });
    });
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setStep(step + 1);

    window.scrollTo(0, 0);
    // const response = await validateFormFlipper(step, data);
    // if (response.success) {
    //   setFormData(data);
    //   setStep(step + 1);
    // } else {
    //   Array.isArray(response) ? setErrors(response) : console.log(response);
    // }

    setLoading(false);
  };

  const onFinished = async (data) => {
    setLoading(true);
    window.scrollTo(0, 0);

    // let response = await postFormFlipper(data);
    if (response.success) {
      setFormData(null);
      reset();
      setStep(step + 1);
    } else {
      Array.isArray(response) ? setErrors(response) : console.log(response);
    }

    setLoading(false);
  };

  return (
    <section>
      <title>Dashboard Penerbit | Propertree</title>
      <NavbarPenerbit />
      <div className="flex flex-row gap-2 py-14 lg:py-24">
        <div className="md:w-10/12 lg:w-3/5 max-w-[900px] mx-auto">
          <FormProvider {...methods}>
            {step == 1 ? (
              <FormInformasi
                formData={formData}
                control={control}
                totalSteps={totalStep}
                isLoading={isLoading}
                onBack={() => setStep(step - 1)}
                currentStep={step}
                onSubmit={handleSubmit(onSubmit)}
              />
            ) : step == 2 ? (
              <FormInformasiDetail
                formData={formData}
                control={control}
                totalSteps={totalStep}
                isLoading={isLoading}
                onBack={() => setStep(step - 1)}
                currentStep={step}
                onSubmit={handleSubmit(onFinished)}
              />
            ) : (
              <p>asasa</p>
            )}
          </FormProvider>
        </div>
      </div>
      <BackToTop />
    </section>
  );
}
