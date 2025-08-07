import { useEffect } from "react";
import { Card } from "./Card";
import {
  Progress,
  ProgressAset,
  ProgressBank,
  ProgressBiodata,
  ProgressDetail,
  ProgressDokumen,
  ProgressPajak,
  ProgressPenanggungJawab,
  ProgressProfit,
} from "../progress";
import { Buttons } from "../buttons";

export function CardFormStepper({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <Progress total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-black"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperDetail({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressDetail total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-black"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycBiodata({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressBiodata total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycPajak({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressPajak total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycPenanggungJawab({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressPenanggungJawab
                total={totalSteps}
                current={currentStep}
              />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycAsetPenerbit({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressAset total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycProfitPenerbit({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressProfit total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycDokumenPenerbit({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressDokumen total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
export function CardFormStepperKycBankPenerbit({
  onSubmit,
  onBack,
  children,
  totalSteps,
  currentStep,
  isLoading,
  title,
  description,
  subtitle,
}) {
  useEffect(() => {
    document.onkeydown = (e) => {
      if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
        typeof onBack == "function" && onBack();
      if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
        typeof onSubmit == "function" && onSubmit();
    };
  }, []);
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        typeof onSubmit === "function" && onSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [onSubmit]);

  return (
    <div className="mx-4 md:mx-0">
      <Card>
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div className="mt-5">
              <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
                {subtitle}
              </h2>
              <ProgressBank total={totalSteps} current={currentStep} />
            </div>

            {children}

            <div className="flex font-card items-center gap-3">
              {currentStep != 1 && (
                <Buttons
                  title="Kembali"
                  color="transparent"
                  onClick={onBack}
                  className="text-[#1E50AF]"
                />
              )}
              <Buttons
                title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
                color="primary"
                isLoading={isLoading}
                submit
                className="ml-auto rounded-md font-medium font-card"
                onClick={onSubmit}
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
// export function CardFormStepperDetail({
//   onSubmit,
//   onBack,
//   children,
//   totalSteps,
//   currentStep,
//   isLoading,
//   title,
//   description,
//   subtitle,
// }) {
//   useEffect(() => {
//     document.onkeydown = (e) => {
//       if (e.ctrlKey && e.key == "ArrowLeft" && currentStep > 1)
//         typeof onBack == "function" && onBack();
//       if (e.ctrlKey && e.key == "ArrowRight" && currentStep < totalSteps)
//         typeof onSubmit == "function" && onSubmit();
//     };
//   }, []);
//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (e.key === "Enter") {
//         e.preventDefault();
//         typeof onSubmit === "function" && onSubmit();
//       }
//     };

//     document.addEventListener("keydown", handleKeyPress);

//     return () => {
//       document.removeEventListener("keydown", handleKeyPress);
//     };
//   }, [onSubmit]);

//   return (
//     <div className="mx-4 md:mx-0">
//       <Card>
//         <form onSubmit={onSubmit}>
//           <div className="space-y-6">
//             <div className="mt-5">
//               <h2 className="text-[#333333] flex justify-center pb-6 font-bold text-base  leading-7">
//                 {subtitle}
//               </h2>
//               <ProgressDetail total={totalSteps} current={currentStep} />
//             </div>

//             {children}

//             <div className="flex font-card items-center gap-3">
//               {currentStep != 1 && (
//                 <Buttons
//                   title="Kembali"
//                   color="transparent"
//                   onClick={onBack}
//                   className="text-[#1E50AF]"
//                 />
//               )}
//               <Buttons
//                 title={currentStep == totalSteps ? "Selesai" : "Lanjutkan"}
//                 color="primary"
//                 isLoading={isLoading}
//                 submit
//                 className="ml-auto rounded-md font-medium font-card"
//                 onClick={onSubmit}
//               />
//             </div>
//           </div>
//         </form>
//       </Card>
//     </div>
//   );
// }
