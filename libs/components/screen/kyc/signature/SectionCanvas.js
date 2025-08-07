import React, { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";

const SignatureCanvasImage = ({ onSave }) => {
  const signatureRef = useRef();

  const clearSignature = () => {
    signatureRef.current.clear();
  };

  const saveSignature = () => {
    const dataUrl = signatureRef.current.toDataURL();
    onSave(dataUrl);
  };

  return (
    <div className="mt-6">
      <SignatureCanvas
        ref={signatureRef}
        penColor="black"
        canvasProps={{ width: 906, height: 637, className: "border border-[#BDBDBD] rounded-lg" }}
        />
    <button
          className="   text-[#1E50AF] font-semibold ml-auto flex py-2 px-8 rounded-md"
          onClick={clearSignature}
        >
          Hapus
        </button>
    </div>
  );
};

export default SignatureCanvasImage;
