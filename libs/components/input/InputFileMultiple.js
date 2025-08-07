import { isImageFile } from "helpers/validation";
import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useFormContext } from "react-hook-form";

export function InputFileMultiple({
  label,
  errMessage,
  name,
  rules,
  disabled,
  optional,
  accept,
  must,
  mode = "update",
}) {
  const { register, unregister, setValue, watch } = useFormContext();

  const files = watch(name);

  const onDrop = useCallback(
    (droppedFiles) => {
      let newFiles =
        mode === "update" ? droppedFiles : [...(files || []), ...droppedFiles];
      if (mode === "append") {
        newFiles = newFiles.reduce((prev, file) => {
          const fo = Object.entries(file);
          if (
            prev.find((e) => {
              const eo = Object.entries(e);
              return eo.every(
                ([key, value], index) =>
                  key === fo[index][0] && value === fo[index][1]
              );
            })
          ) {
            return prev;
          } else {
            return [...prev, file];
          }
        }, []);
      }
      setValue(name, newFiles);
    },
    [setValue, mode, name, files]
  );

  const removeFile = useCallback(
    (index) => {
      setValue(
        name,
        files.filter((e, i) => i != index)
      );
    },
    [setValue, mode, name, files]
  );

  const { getRootProps, getInputProps, open, isDragActive } = useDropzone({
    noClick: true,
    onDrop,
    accept,
  });

  useEffect(() => {
    register(name, rules);
    return () => {
      unregister(name);
    };
  }, [register, unregister, name]);

  return (
    <div className="text-blacksy-2 grid">
      <label className="capitalize font-normal leading-6 text-sm">
        {label}
        {optional && (
          <span className="text-xs text-graysy-3"> ( tidak wajib ) </span>
        )}
        {must && <span className="text-lg text-[#A21D21]">* </span>}
      </label>
      <div {...getRootProps()}>
        <input
          type="file"
          multiple
          {...getInputProps()}
          name={name}
          disabled={disabled}
        />
        <div
          className={
            "relative w-full p-6 rounded-md border transition " +
            (isDragActive
              ? " border-dashed border-[#BDBDBD]"
              : " border-dashed border-[#BDBDBD]")
          }
        >
          {/* Optionally you may display a preview of the file(s) */}
          <div className="flex flex-wrap gap-4 justify-center">
            {!!files?.length &&
              files.map((file, index) => (
                <div key={file.name} className="group relative">
                  {isImageFile(file.name) ? (
                    <img
                      className="w-32 h-32 object-cover object-center rounded-md"
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      title={file.name}
                    />
                  ) : (
                    <div
                      className="w-32 h-32 border justify-center flex flex-col border-graysy-3 rounded-md items-center bg-white"
                      title={file.name}
                    >
                      <img
                        className="w-9 pt-2"
                        src="/icon/pdf.svg"
                        alt="icon file pdf"
                      />
                      <p className="p-1 mt-2 text-center text-sm truncate w-full">
                        {file.name}
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    className="absolute top-1 right-1 transition opacity-0 group-hover:opacity-100"
                    onClick={() => removeFile(index)}
                  >
                    <svg
                      width="14"
                      height="15"
                      viewBox="0 0 14 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.66658 3.50004H8.33325C8.33325 3.14642 8.19278 2.80728 7.94273 2.55723C7.69268 2.30718 7.35354 2.16671 6.99992 2.16671C6.6463 2.16671 6.30716 2.30718 6.05711 2.55723C5.80706 2.80728 5.66658 3.14642 5.66658 3.50004ZM4.33325 3.50004C4.33325 2.7928 4.6142 2.11452 5.1143 1.61442C5.6144 1.11433 6.29267 0.833374 6.99992 0.833374C7.70716 0.833374 8.38544 1.11433 8.88554 1.61442C9.38563 2.11452 9.66658 2.7928 9.66658 3.50004H12.9999C13.1767 3.50004 13.3463 3.57028 13.4713 3.6953C13.5963 3.82033 13.6666 3.9899 13.6666 4.16671C13.6666 4.34352 13.5963 4.51309 13.4713 4.63811C13.3463 4.76314 13.1767 4.83337 12.9999 4.83337H12.4119L11.8213 11.7267C11.7645 12.3923 11.4599 13.0124 10.9678 13.4643C10.4757 13.9161 9.83198 14.1668 9.16392 14.1667H4.83592C4.16786 14.1668 3.5241 13.9161 3.03202 13.4643C2.53993 13.0124 2.23537 12.3923 2.17859 11.7267L1.58792 4.83337H0.999919C0.823108 4.83337 0.653538 4.76314 0.528514 4.63811C0.40349 4.51309 0.333252 4.34352 0.333252 4.16671C0.333252 3.9899 0.40349 3.82033 0.528514 3.6953C0.653538 3.57028 0.823108 3.50004 0.999919 3.50004H4.33325ZM8.99992 7.50004C8.99992 7.32323 8.92968 7.15366 8.80466 7.02864C8.67963 6.90361 8.51006 6.83337 8.33325 6.83337C8.15644 6.83337 7.98687 6.90361 7.86185 7.02864C7.73682 7.15366 7.66658 7.32323 7.66658 7.50004V10.1667C7.66658 10.3435 7.73682 10.5131 7.86185 10.6381C7.98687 10.7631 8.15644 10.8334 8.33325 10.8334C8.51006 10.8334 8.67963 10.7631 8.80466 10.6381C8.92968 10.5131 8.99992 10.3435 8.99992 10.1667V7.50004ZM5.66658 6.83337C5.48977 6.83337 5.3202 6.90361 5.19518 7.02864C5.07016 7.15366 4.99992 7.32323 4.99992 7.50004V10.1667C4.99992 10.3435 5.07016 10.5131 5.19518 10.6381C5.3202 10.7631 5.48977 10.8334 5.66658 10.8334C5.8434 10.8334 6.01297 10.7631 6.13799 10.6381C6.26301 10.5131 6.33325 10.3435 6.33325 10.1667V7.50004C6.33325 7.32323 6.26301 7.15366 6.13799 7.02864C6.01297 6.90361 5.8434 6.83337 5.66658 6.83337Z"
                        fill="#E02828"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            <button
              type="button"
              className="w-18 h-32  justify-center flex flex-col border-dashed border-graysy-2 rounded-md text-7xl items-center text-graysy-3"
              onClick={open}
            >
              <img
                className="w-[100px] pt-2 flex flex-col justify-center"
                src="/icon/Document.svg"
                alt="icon file text"
              />
              <p className="p-1 mt-2 text-center w-full text-sm ">
                Tarik atau upload file di sini
              </p>
            </button>
          </div>
          <div
            className={`absolute w-full h-full top-0 left-0 flex justify-center items-center bg-graysy-2/70 transition ${
              isDragActive ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            Drop your file here
          </div>
        </div>
      </div>
      <span
        className={`text-xs text-red-500 ${
          errMessage ? "visible" : "invisible"
        }`}
      >
        {errMessage || "."}
      </span>
    </div>
  );
}
